"""Time and place: where readers are and when, in their own time, they study.

Pure: takes the GA4 rows `pull.py` fetched (`when_where`, `continent_week`, `geo_*`)
and returns the figures `render.render_place` draws. GA4 reports the hour in the
property's time zone; each row is moved to the reader's own clock through the zone
of their country, or of their state or province where a country has several.
"""
from __future__ import annotations

import collections
import datetime as dt
from zoneinfo import ZoneInfo

COUNTRY_ZONE = {
    "Nigeria": "Africa/Lagos", "Cameroon": "Africa/Douala", "Ghana": "Africa/Accra", "Kenya": "Africa/Nairobi",
    "Botswana": "Africa/Gaborone", "Zimbabwe": "Africa/Harare", "South Africa": "Africa/Johannesburg",
    "Uganda": "Africa/Kampala", "Tanzania": "Africa/Dar_es_Salaam", "Zambia": "Africa/Lusaka", "Egypt": "Africa/Cairo",
    "Ethiopia": "Africa/Addis_Ababa", "Rwanda": "Africa/Kigali", "Morocco": "Africa/Casablanca", "Malawi": "Africa/Blantyre",
    "Namibia": "Africa/Windhoek", "Côte d’Ivoire": "Africa/Abidjan", "Senegal": "Africa/Dakar", "Mauritius": "Indian/Mauritius",
    "Thailand": "Asia/Bangkok", "India": "Asia/Kolkata", "Pakistan": "Asia/Karachi", "Singapore": "Asia/Singapore",
    "Hong Kong": "Asia/Hong_Kong", "China": "Asia/Shanghai", "Taiwan": "Asia/Taipei", "Japan": "Asia/Tokyo",
    "South Korea": "Asia/Seoul", "Philippines": "Asia/Manila", "Malaysia": "Asia/Kuala_Lumpur", "Vietnam": "Asia/Ho_Chi_Minh",
    "Indonesia": "Asia/Jakarta", "Bangladesh": "Asia/Dhaka", "Sri Lanka": "Asia/Colombo", "Nepal": "Asia/Kathmandu",
    "United Arab Emirates": "Asia/Dubai", "Saudi Arabia": "Asia/Riyadh", "Israel": "Asia/Jerusalem", "Türkiye": "Europe/Istanbul",
    "Lebanon": "Asia/Beirut", "Jordan": "Asia/Amman", "Qatar": "Asia/Qatar", "Kuwait": "Asia/Kuwait",
    "United Kingdom": "Europe/London", "Ireland": "Europe/Dublin", "France": "Europe/Paris", "Germany": "Europe/Berlin",
    "Netherlands": "Europe/Amsterdam", "Belgium": "Europe/Brussels", "Switzerland": "Europe/Zurich", "Spain": "Europe/Madrid",
    "Italy": "Europe/Rome", "Portugal": "Europe/Lisbon", "Poland": "Europe/Warsaw", "Sweden": "Europe/Stockholm",
    "Norway": "Europe/Oslo", "Denmark": "Europe/Copenhagen", "Finland": "Europe/Helsinki", "Greece": "Europe/Athens",
    "Romania": "Europe/Bucharest", "Ukraine": "Europe/Kyiv", "Czechia": "Europe/Prague", "Austria": "Europe/Vienna",
    "Hungary": "Europe/Budapest", "Jamaica": "America/Jamaica", "Trinidad & Tobago": "America/Port_of_Spain",
    "Colombia": "America/Bogota", "Peru": "America/Lima", "Chile": "America/Santiago", "Argentina": "America/Argentina/Buenos_Aires",
    "Brazil": "America/Sao_Paulo", "Mexico": "America/Mexico_City", "New Zealand": "Pacific/Auckland",
    "Australia": "Australia/Sydney",
}
US_ZONE = {
    "America/Los_Angeles": ("California", "Washington", "Oregon", "Nevada"),
    "America/Denver": ("Colorado", "Utah", "New Mexico", "Idaho", "Montana", "Wyoming"),
    "America/Phoenix": ("Arizona",),
    "America/Chicago": ("Illinois", "Texas", "Minnesota", "Wisconsin", "Missouri", "Iowa", "Louisiana", "Alabama",
                        "Mississippi", "Oklahoma", "Kansas", "Nebraska", "Arkansas", "Tennessee", "South Dakota", "North Dakota"),
    "America/Anchorage": ("Alaska",), "Pacific/Honolulu": ("Hawaii",),
}
CA_ZONE = {
    "America/Vancouver": ("British Columbia",), "America/Edmonton": ("Alberta",), "America/Regina": ("Saskatchewan",),
    "America/Winnipeg": ("Manitoba",), "America/Halifax": ("Nova Scotia", "New Brunswick", "Prince Edward Island"),
    "America/St_Johns": ("Newfoundland and Labrador",),
}
AU_ZONE = {"Australia/Perth": ("Western Australia",), "Australia/Brisbane": ("Queensland",),
           "Australia/Adelaide": ("South Australia",), "Australia/Darwin": ("Northern Territory",)}
_BY_REGION = {"United States": (US_ZONE, "America/New_York"), "Canada": (CA_ZONE, "America/Toronto"),
              "Australia": (AU_ZONE, "Australia/Sydney")}
DAYS = ("Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun")
DAY_NAMES = dict(zip(DAYS, ("Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays", "Sundays")))


def zone_for(country: str, region: str) -> str | None:
    """The reader's IANA zone, or None where the country isn't known."""
    if country in _BY_REGION:
        table, default = _BY_REGION[country]
        return next((z for z, names in table.items() if region in names), default)
    return COUNTRY_ZONE.get(country)


def local_time(date_hour: str, zone: str, property_tz: str) -> dt.datetime:
    """`2026101918` in the property's zone → the same moment on the reader's clock."""
    t = dt.datetime.strptime(date_hour, "%Y%m%d%H").replace(tzinfo=ZoneInfo(property_tz))
    return t.astimezone(ZoneInfo(zone))


def hour_label(h: int) -> str:
    return f"{h % 12 or 12} {'am' if h < 12 else 'pm'}"


def place(g: dict, property_tz: str = "America/Toronto") -> dict:
    grid = [[0.0] * 24 for _ in range(7)]           # weekday × local hour, engaged seconds
    by_country_hour = collections.defaultdict(lambda: [0.0] * 24)
    placed = unplaced = 0.0
    for country, region, dh, _sess, secs in g.get("when_where") or []:
        s = float(secs)
        z = zone_for(country, region)
        if not z or s <= 0:
            unplaced += s
            continue
        t = local_time(dh, z, property_tz)
        grid[t.weekday()][t.hour] += s
        by_country_hour[country][t.hour] += s
        placed += s
    hours = [sum(grid[d][h] for d in range(7)) for h in range(24)]
    days = [sum(row) for row in grid]
    total = sum(hours) or 1

    def share(lo, hi):  # local hours lo..hi-1, wrapping midnight
        hs = range(lo, hi) if lo < hi else list(range(lo, 24)) + list(range(0, hi))
        return round(100 * sum(hours[h] for h in hs) / total)

    weeks = collections.defaultdict(dict)
    for wk, cont, users, sess, secs in g.get("continent_week") or []:
        if cont != "(not set)":
            weeks[wk][cont] = {"people": int(users), "sessions": int(sess), "hours": round(float(secs) / 3600, 1)}
    conts = collections.Counter()
    for w in weeks.values():
        for c, v in w.items():
            conts[c] += v["hours"]
    peak_country = {c: max(range(24), key=lambda h: v[h]) for c, v in by_country_hour.items() if sum(v) >= 3600}
    return {
        "place_grid": [[round(x / 3600, 2) for x in row] for row in grid],
        "place_hours": [round(x / 3600, 1) for x in hours],
        "place_days": [round(x / 3600, 1) for x in days],
        "place_peak_hour": max(range(24), key=lambda h: hours[h]) if placed else None,
        "place_peak_day": DAYS[max(range(7), key=lambda d: days[d])] if placed else None,
        "place_evening_pct": share(18, 24), "place_late_pct": share(0, 6),
        "place_morning_pct": share(6, 12), "place_afternoon_pct": share(12, 18),
        "place_weekend_pct": round(100 * (days[5] + days[6]) / total),
        "place_unplaced_pct": round(100 * unplaced / ((placed + unplaced) or 1)),
        "place_continents": [(c, round(h, 1)) for c, h in conts.most_common()],
        "place_continent_weeks": [{"week": wk, **{c: weeks[wk].get(c, {}).get("hours", 0) for c in conts}}
                                  for wk in sorted(weeks)],
        "place_country_peak": peak_country,
    }
