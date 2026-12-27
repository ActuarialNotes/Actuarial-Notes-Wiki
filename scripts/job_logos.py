#!/usr/bin/env python3
"""The employers' logos on the Jobs page (docs/jobs.md, "Pictures").

    python3 scripts/job_logos.py                 # fetch every logo not kept yet
    python3 scripts/job_logos.py --only hcsc,ey  # fetch these again
    python3 scripts/job_logos.py --missing       # list the keys with no logo

SITES names each employer's own website, by the key its postings carry: the
source's id in quiz/api/_jobs/sources.js, or the board's for Greenhouse, Ashby
and Lever. The logo is the icon that site declares (its apple-touch-icon, or its
largest favicon). Where the site won't answer a script, the same icon is read
from Google's favicon service. Each is kept as a PNG of at most 128 px in
quiz/public/job-logos/. quiz/src/data/jobLogos.json lists the keys that have one,
for the app, and scripts/job_logos.json records where each was read. Never
hand-edit either: add a line to SITES and re-run.

An icon under 24 px, or a blank one, is not kept, and the posting shows the
employer's initials. Protective is left out: its site declares Sitecore's icon,
the software it runs on. Look at a new logo before committing it: a site can
answer with its platform's icon rather than its own.

Needs Pillow.
"""
import argparse
import datetime
import io
import json
import re
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from html import unescape
from pathlib import Path
from urllib.parse import urljoin

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'quiz/public/job-logos'
KEYS = ROOT / 'quiz/src/data/jobLogos.json'
DATA = ROOT / 'scripts/job_logos.json'
EDGE = 128
MIN_EDGE = 24
AGENT = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'

SITES = {k: v for k, v in (line.split() for line in '''
oscar www.hioscar.com
ethoslife www.ethos.com
pieinsurance www.pieinsurance.com
cloverhealth www.cloverhealth.com
coalition www.coalitioninc.com
mavenclinic www.mavenclinic.com
waymo waymo.com
lemonade www.lemonade.com
akur8 www.akur8.com
kin www.kin.com
steadily www.steadily.com
openly openly.com
ladder www.ladderlife.com
shepherd shepherdinsurance.com
bestow www.bestow.com
branchinsurance www.ourbranch.com
standinsurance www.standinsurance.com
hyperexponential www.hyperexponential.com
alan alan.com
pearlhealth pearlhealth.com
perrknight www.perrknight.com
arcadia arcadia.io
lyrahealth www.lyrahealth.com
intact www.intact.ca
allianz www.allianz.com
munichre www.munichre.com
marsh www.marsh.com
wtw www.wtwco.com
addactis www.addactis.com
wakam www.wakam.com
newyorklife www.newyorklife.com
tiaa www.tiaa.org
qbe www.qbe.com
pacificlife www.pacificlife.com
massmutual www.massmutual.com
thrivent www.thrivent.com
assurant www.assurant.com
uhg www.uhc.com
hcsc www.hcsc.com
elevance www.elevancehealth.com
cigna www.thecignagroup.com
cvs www.cvshealth.com
humana www.humana.com
excellus www.excellusbcbs.com
bcbsmn www.bluecrossmn.com
caresource www.caresource.com
chenmed www.chenmed.com
isio www.isio.com
swissre www.swissre.com
hannoverre www.hannover-re.com
partnerre www.partnerre.com
odyssey www.odysseygroup.com
wawanesa www.wawanesa.com
icbc www.icbc.com
mapfre www.mapfre.com
farmers www.farmers.com
erie www.erieinsurance.com
lincoln www.lincolnfinancial.com
aflac www.aflac.com
gjensidige www.gjensidige.no
discovery www.discovery.co.za
ey www.ey.com
centene jobs.centene.com
icw www.icwgroup.com
highmark careers.highmarkhealth.org
cdphp careers.cdphp.com
bupauk careers.bupa.co.uk
rbc www.rbc.com
bmo www.bmo.com
fidelity www.fidelity.com
molina www.molinahealthcare.com
amfam newsroom.amfam.com
corewell corewellhealth.org
societegenerale careers.societegenerale.com
pwcuk www.pwc.co.uk
fremtind www.fremtind.no
skandia www.skandia.se
ethias www.ethias.be
uniqa www.uniqagroup.com
signaliduna www.signal-iduna.de
royallondon www.royallondon.com
kofc careers.kofc.org
chubb www.chubb.com
scor www.scor.com
verisk www.verisk.com
gmfinancial www.gmfinancial.com
afgroup www.afgroup.com
bcbsm www.bcbsm.com
guidewell www.guidewell.com
standardlife www.standardlife.co.uk
westfield www.westfieldinsurance.com
blueshieldca www.blueshieldca.com
income www.income.com.sg
greateastern www.greateasternlife.com
exl www.exlservice.com
definity www.definity.com
kpmggs kpmg.com
ascot ascotgroup.com
guardiangroup www.myguardiangroup.com
wd-travelers www.travelers.com
wd-allstate www.allstate.com
wd-manulife www.manulife.com
wd-aig www.aig.com
wd-sunlife www.sunlife.com
wd-thehartford www.thehartford.com
wd-cna www.cna.com
wd-kemper investors.kemper.com
wd-gaig www.greatamericaninsurancegroup.com
wd-amfam newsroom.amfam.com
wd-pru www.prudential.com
wd-prudential www.prudentialplc.com
wd-unum www.unum.com
wd-globelife www.globelifeinsurance.com
wd-corebridgefinancial www.corebridgefinancial.com
wd-everestre www.everestglobal.com
wd-archgroup www.archgroup.com
wd-axiscapital www.axiscapital.com
wd-empower www.empower.com
wd-lloyds www.lloyds.com
wd-nationwide www.nationwide.com
wd-usaa www.usaa.com
wd-geico www.geico.com
wd-northwesternmutual www.northwesternmutual.com
wd-mutualofomaha www.mutualofomaha.com
wd-bcbsa www.bcbs.com
wd-guardianlife www.guardianlife.com
wd-desjardins www.desjardins.com
wd-aviva www.aviva.com
wd-beneva www.beneva.ca
wd-ia ia.ca
wd-tmhcc www.tmhcc.com
wd-aia www.aia.com
wd-pwc www.pwc.com
wd-hubinternational www.hubinternational.com
wd-transre www.transre.com
wd-countryfinancial www.countryfinancial.com
wd-trustage www.trustage.com
wd-sentryinsurance www.sentry.com
wd-encova www.encova.com
wd-njm www.njm.com
wd-pennmutual www.pennmutual.com
wd-athene www.athene.com
wd-jackson www.jackson.com
wd-transamerica www.transamerica.com
wd-standard www.standard.com
wd-primerica investors.primerica.com
wd-cnoinc www.cnoinc.com
wd-ameriprise www.ameriprise.com
wd-resolutionlife www.resolutionlife.com
wd-venerable www.venerable.com
wd-bcbst www.bcbst.com
wd-bcbsaz www.azblue.com
wd-bcbsnc www.bluecrossnc.com
wd-bcbsks www.bcbsks.com
wd-bcbskc www.bluekc.com
wd-bcbsri www.bcbsri.com
wd-bcbsla www.lablue.com
wd-premera www.premera.com
wd-point32health www.point32health.org
wd-devoted www.devoted.com
wd-evolent www.evolent.com
wd-primetherapeutics www.primetherapeutics.com
wd-fticonsulting www.fticonsulting.com
wd-huron ir.huronconsultinggroup.com
wd-crowe www.crowe.com
wd-rsm rsmus.com
wd-bdo www.bdo.co.uk
wd-td www.td.com
wd-foresters www.foresters.com
wd-hagerty www.hagerty.com
wd-uhaul www.uhaul.com
wd-msamlin www.msamlin.com
wd-challenger www.challenger.com.au
wd-tal www.tal.com.au
wd-fwd www.fwd.com
wd-oldmutual www.oldmutual.com
wd-nngroup www.nn-group.com
wd-athora www.athora.com
wd-swisslife www.swisslife.com
wd-genpact www.genpact.com
wd-guidewire www.guidewire.com
wd-duckcreek www.duckcreek.com
wd-sedgwick www.sedgwick.com
wd-ryansg www.ryanspecialty.com
wd-acrisure www.acrisure.com
wd-phsorg www.phs.org
wd-frostbank www.frostbank.com
wd-jeffersonhealth www.jefferson.edu
wd-porch porch.com
wd-godirect www.voya.com
wd-aaaie csaa-insurance.aaa.com
wd-acg www.acg.aaa.com
wd-markelcorp www.markel.com
wd-pacificsource pacificsource.com
wd-amica www.amica.com
wd-gnw www.genworth.com
wd-sentara www.sentara.com
wd-fmr www.fidelity.com
wd-themutualgroup www.themutualgroup.com
wd-rlicorp www.rlicorp.com
wd-ascensushr www.ascensus.com
wd-aoins www.auto-owners.com
wd-chaucergroup www.chaucergroup.com
wd-just www.wearejust.co.uk
wd-abeilleassurances www.abeille-assurances.fr
wd-ag2rlamondiale ag2rlamondiale.fr
wd-hyperiongrp www.howdengroup.com
wd-capita www.capita.com
wd-lifeworks www.telus.com
wd-iatinsurancegroup www.iatinsurancegroup.com
wd-hiscox www.hiscox.com
wd-hastingsdirect www.hastingsdirect.com
wd-msreinsurance www.msreinsurance.com
wd-willisre www.willisre.com
wd-awac www.awac.com
wd-sanford www.sanfordhealth.org
wd-careoregon www.careoregon.org
wd-lbg www.lloydsbankinggroup.com
wd-healthfirst healthfirst.org
wd-geisinger www.geisinger.org
wd-imh intermountainhealthcare.org
wd-nib www.nib.com.au
wd-absa www.absa.africa
wd-bupa www.bupa.com
wd-deloitteie www.deloitte.com
dwsimpson www.dwsimpson.com
ipsgroup www.ipsgroup.co.uk
eames www.eamesconsulting.com
hfg www.hfg.co.uk
oliverjames www.oliverjames.com
staractuarial www.staractuarial.com
'''.strip().splitlines())}


def get(url, timeout=20):
    """The body and final address of a page or picture."""
    req = urllib.request.Request(url, headers={'User-Agent': AGENT, 'Accept': '*/*', 'Accept-Language': 'en'})
    with urllib.request.urlopen(req, timeout=timeout) as res:
        return res.read(4_000_000), res.geturl()


def declared_icons(html, base):
    """The icons a page declares, the likeliest logo first: touch icons, then favicons, the largest first."""
    found = []
    for tag in re.findall(r'<link\b[^>]*>', html, re.I):
        attrs = {k.lower(): unescape(a or b or c) for k, a, b, c in re.findall(r'([\w-]+)\s*=\s*(?:"([^"]*)"|\'([^\']*)\'|([^\s>]+))', tag)}
        rel, href = attrs.get('rel', '').lower(), attrs.get('href', '').strip()
        if not href or href.startswith('data:') or 'icon' not in rel or 'mask' in rel or '.svg' in href.lower():
            continue
        size = max([int(n) for n in re.findall(r'(\d+)x\d+', attrs.get('sizes', ''), re.I)] or [0])
        touch = 'apple-touch' in rel
        found.append((touch or size >= 96, size or (180 if touch else 0), urljoin(base, href)))
    found.sort(key=lambda f: f[:2], reverse=True)
    return list(dict.fromkeys(url for _, _, url in found))


def picture(body):
    """The largest square-enough frame of an icon file as an image of at most EDGE px, or None."""
    from PIL import Image
    try:
        im = Image.open(io.BytesIO(body))
        if im.format == 'ICO':
            im.size = max(im.info['sizes'])
        im = im.convert('RGBA')
    except Exception:
        return None
    if min(im.size) < MIN_EDGE or max(im.size) > 2 * min(im.size):
        return None
    # Blank on the white plate it is drawn on: nothing to recognise.
    plate = Image.new('RGBA', im.size, 'white')
    plate.alpha_composite(im)
    lo, hi = plate.convert('L').getextrema()
    if hi - lo < 24:
        return None
    im.thumbnail((EDGE, EDGE), Image.LANCZOS)
    return im


def find(key):
    """(image, where it was read) for one employer: the first of its icons that is big enough, else the biggest."""
    site = SITES[key]
    urls = []
    try:
        html, base = get(f'https://{site}/')
        urls = declared_icons(html.decode('utf-8', 'replace'), base)[:6]
        urls += [urljoin(base, '/apple-touch-icon.png'), urljoin(base, '/favicon.ico')]
    except Exception:
        urls = []
    urls.append(f'https://www.google.com/s2/favicons?domain={site}&sz=128')
    best = None
    for url in urls:
        try:
            im = picture(get(url)[0])
        except Exception:
            continue
        if im and (best is None or min(im.size) > min(best[0].size)):
            best = (im, url)
        if best and min(best[0].size) >= 64:
            break
    return best


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--only', help='keys to fetch again, comma separated')
    ap.add_argument('--missing', action='store_true', help='list the keys with no logo and stop')
    args = ap.parse_args()
    kept = json.loads(DATA.read_text())['logos'] if DATA.exists() else {}
    if args.missing:
        print('\n'.join(k for k in SITES if k not in kept))
        return
    keys = args.only.split(',') if args.only else [k for k in SITES if k not in kept]
    unknown = [k for k in keys if k not in SITES]
    if unknown:
        sys.exit(f'Not in SITES: {", ".join(unknown)}')
    OUT.mkdir(parents=True, exist_ok=True)
    today = datetime.date.today().isoformat()
    with ThreadPoolExecutor(12) as pool:
        for key, got in zip(keys, pool.map(find, keys)):
            if not got:
                print(f'no logo: {key} ({SITES[key]})')
                continue
            im, url = got
            im.quantize(128).save(OUT / f'{key}.png', optimize=True)
            kept[key] = {'from': url, 'read': today}
            print(f'{key}: {im.size[0]}x{im.size[1]} {url[:110]}')
    logos = {k: kept[k] for k in SITES if k in kept}
    DATA.write_text(json.dumps({'note': 'Generated by scripts/job_logos.py. Never hand-edit.', 'logos': logos}, indent=1, ensure_ascii=False) + '\n')
    KEYS.write_text(json.dumps(sorted(logos), indent=1) + '\n')
    print(f'{len(logos)} of {len(SITES)} employers have a logo')


if __name__ == '__main__':
    main()
