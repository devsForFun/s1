import type { House } from './houses'

/*
 * The s1 leads shown on /about: one per club that ran the program (gdscrec,
 * gdsc.ui, gdsc.kjc, gdsc_hull).
 *
 * The Next.js site read them at runtime from the Supabase table
 * `s1-leads-info`, and that project no longer exists. No other copy of the
 * rows was found, so this list is empty and /about leaves the leads row out
 * until it is filled in. Each entry: { name, linkedin, website, vibe }.
 */

export interface Lead {
  name: string
  linkedin: string
  website: string
  vibe: House
}

export const leads: Lead[] = []
