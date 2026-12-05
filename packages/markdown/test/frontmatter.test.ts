import { describe, expect, it } from 'vitest'
import { parseFrontmatter } from '../src/lib/frontmatter'

describe('parseFrontmatter', () => {
  it('splits the yaml data from the content', () => {
    const { data, content } = parseFrontmatter(
      '---\nname: Blog\ntags: [寫作]\norder: 2\n---\n# Hi\n',
    )
    expect(data).toEqual({ name: 'Blog', tags: ['寫作'], order: 2 })
    expect(content).toBe('# Hi\n')
  })
  it('returns the whole source when there is no frontmatter', () => {
    expect(parseFrontmatter('# Hi')).toEqual({ data: {}, content: '# Hi' })
  })
  it('accepts an empty block', () => {
    expect(parseFrontmatter('---\n---\nbody')).toEqual({ data: {}, content: 'body' })
  })
  it('rejects frontmatter that is not a mapping', () => {
    expect(() => parseFrontmatter('---\n- a\n---\n')).toThrow('YAML mapping')
  })
})
