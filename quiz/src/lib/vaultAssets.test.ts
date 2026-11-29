import { describe, expect, it } from 'vitest'
import { ownMediaUrl, vaultMediaUrl } from './vaultAssets'

describe('vaultMediaUrl', () => {
  it('serves a vault image from the app itself, at the same path', () => {
    expect(vaultMediaUrl('Media/Figures/Bayes_Theorem.svg')).toBe('/Media/Figures/Bayes_Theorem.svg')
  })

  it('encodes each segment, so a title with spaces, commas and ampersands is one URL', () => {
    expect(
      vaultMediaUrl('Media/Attachments/Mathematical Statistics (Wackerly, Mendenhall, & Scheaffer - 2008) - Cover.jpg'),
    ).toBe('/Media/Attachments/Mathematical%20Statistics%20(Wackerly%2C%20Mendenhall%2C%20%26%20Scheaffer%20-%202008)%20-%20Cover.jpg')
  })

  it('tolerates a leading slash', () => {
    expect(vaultMediaUrl('/Media/Attachments/a.png')).toBe('/Media/Attachments/a.png')
  })

  it('has no copy of anything outside Media/', () => {
    expect(vaultMediaUrl('Concepts/Bayes Theorem.md')).toBeUndefined()
    expect(vaultMediaUrl('README.md')).toBeUndefined()
    expect(vaultMediaUrl('MediaX/a.png')).toBeUndefined()
  })
})

describe('ownMediaUrl', () => {
  const RAW = 'https://raw.githubusercontent.com/ActuarialNotes/Actuarial-Notes-Wiki/main'

  it('moves a hotlinked vault image onto the app', () => {
    expect(ownMediaUrl(`${RAW}/Media/Attachments/srm-q48-tree.png`)).toBe('/Media/Attachments/srm-q48-tree.png')
  })

  it('keeps an encoded name one URL', () => {
    expect(ownMediaUrl(`${RAW}/Media/Attachments/a%20b.png`)).toBe('/Media/Attachments/a%20b.png')
  })

  it('leaves any other URL alone', () => {
    expect(ownMediaUrl('https://example.com/Media/a.png')).toBe('https://example.com/Media/a.png')
    expect(ownMediaUrl(`${RAW}/Concepts/a.md`)).toBe(`${RAW}/Concepts/a.md`)
  })
})
