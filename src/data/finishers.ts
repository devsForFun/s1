/*
 * The s1 hall of fame: everyone who finished devsForFun season 1.
 *
 * The Next.js site read these rows at runtime from the Supabase table
 * `s1-finishers`. That project no longer exists (its host stopped resolving in
 * 2025), so the rows live here and every page is built from them. They come
 * from the program's own record, old/src/hallOfFame/s1/data.json (January 2024,
 * the source the Supabase table was filled from), with two changes the live
 * site already made: `gender` is left out (the API stripped it), and houses use
 * their s1 names (blue = moonwind, red = scarletnova).
 *
 * Order is the order the hall of fame shows them in.
 */

import type { House } from './houses'

export interface Finisher {
  name: string
  /** URL slug: /hall-of-fame/<username> */
  username: string
  country: string
  club: string
  vibe: House
  github: string
  /** Empty when the finisher gave none; the profile then shows no LinkedIn link. */
  linkedin: string
  /** The six projects, as live site + repo pairs (labels in ProfileCard.astro). */
  pd2site: string
  pd2repo: string
  pd1site: string
  pd1repo: string
  rdcsite: string
  rdcrepo: string
  d14site: string
  d14repo: string
  d12site1: string
  d12repo1: string
  d12site2: string
  d12repo2: string
}

export const finishers: Finisher[] = [
  {
    name: 'Jeffin Issac',
    username: 'Jeffin-Issac',
    country: 'India',
    club: 'gdsc-kjc',
    vibe: 'moonwind',
    github: 'https://github.com/Jeffin03',
    linkedin: '',
    pd2site: 'https://jeffin03.github.io/devsForFun/Green_Screen/',
    pd2repo: 'https://github.com/Jeffin03/devsForFun/tree/main/Green_Screen',
    pd1site: 'https://jeffin03.github.io/devsForFun/ToDo-app/',
    pd1repo: 'https://github.com/Jeffin03/devsForFun/tree/main/ToDo-app',
    rdcsite: 'https://jeffin03.github.io/devsForFun/NotesPage-clone/',
    rdcrepo: 'https://github.com/Jeffin03/devsForFun/tree/main/NotesPage-clone/',
    d14site: 'https://jeffin03.github.io/devsForFun/image-filter-app/',
    d14repo: 'https://github.com/Jeffin03/devsForFun/tree/main/image-filter-app',
    d12site1: 'https://jeffin03.github.io/devsForFun/custom-new-tab/',
    d12repo1: 'https://github.com/Jeffin03/devsForFun/tree/main/custom-new-tab',
    d12site2: 'https://jeffin03.github.io/devsForFun/counter-app/',
    d12repo2: 'https://github.com/Jeffin03/devsForFun/tree/main/counter-app',
  },
  {
    name: 'Nikhil Kumar',
    username: 'Nikhil-Kumar',
    country: 'India',
    club: 'gdsc-kjc',
    vibe: 'moonwind',
    github: 'https://github.com/nikhilcodes0',
    linkedin: 'https://www.linkedin.com/in/nikhil-kumar-408758202/',
    pd2site: 'https://nikhilcodes0.github.io/devforfun/Green-Filter/',
    pd2repo: 'https://github.com/nikhilcodes0/devforfun/tree/master/Green-Filter/',
    pd1site: 'https://nikhilcodes0.github.io/devforfun/To-Do-List/',
    pd1repo: 'https://github.com/nikhilcodes0/devforfun/tree/master/To-Do-List',
    rdcsite: 'https://nikhilcodes0.github.io/devforfun/Project_1',
    rdcrepo: 'https://github.com/nikhilcodes0/devforfun/tree/master/Project_1',
    d14site: 'https://nikhilcodes0.github.io/devforfun/Image-Filter/',
    d14repo: 'https://github.com/nikhilcodes0/devforfun/tree/master/Image-Filter/',
    d12site1: 'https://nikhilcodes0.github.io/devforfun/New-Tab-Page/',
    d12repo1: 'https://github.com/nikhilcodes0/devforfun/tree/master/New-Tab-Page',
    d12site2: 'https://nikhilcodes0.github.io/devforfun/Project_2(counter-app)/',
    d12repo2: 'https://github.com/nikhilcodes0/devforfun/tree/master/Project_2(counter-app)',
  },
  {
    name: 'Lakshmana Srinandan Yadav Korrayi',
    username: 'Lakshmana-Srinandan-Yadav-Korrayi',
    country: 'India',
    club: 'gdsc-rec',
    vibe: 'scarletnova',
    github: 'https://github.com/Nandan328',
    linkedin: 'https://www.linkedin.com/in/nandan-yadav-710897263/',
    pd2site: 'https://nandan328.github.io/Green-Screen/',
    pd2repo: 'https://github.com/Nandan328/Green-Screen',
    pd1site: 'https://nandan328.github.io/To-Do-List/',
    pd1repo: 'https://github.com/Nandan328/To-Do-List',
    rdcsite: 'https://nandan328.github.io/First-website/',
    rdcrepo: 'https://github.com/Nandan328/First-website',
    d14site: 'https://nandan328.github.io/Image-Filter/',
    d14repo: 'https://github.com/Nandan328/Image-Filter',
    d12site1: 'https://nandan328.github.io/Clock/',
    d12repo1: 'https://github.com/Nandan328/Clock',
    d12site2: 'https://nandan328.github.io/Counter-app/',
    d12repo2: 'https://github.com/Nandan328/Counter-app',
  },
  {
    name: 'Muamar Zidan Tri Antoro',
    username: 'Muamar-Zidan-Tri-Antoro',
    country: 'Indonesia',
    club: 'gdsc-ui',
    vibe: 'moonwind',
    github: 'https://github.com/muamarzidan',
    linkedin: 'https://www.linkedin.com/in/muamar-zidan/',
    pd2site: 'https://muamarzidan.github.io/Projects_GDSCUI/Devfest/GreenScreenApp/index.html',
    pd2repo: 'https://github.com/muamarzidan/Projects_GDSCUI/tree/main/Devfest/GreenScreenApp',
    pd1site: 'https://muamarzidan.github.io/Projects_GDSCUI/Devfest/TodoApp/index.html',
    pd1repo: 'https://github.com/muamarzidan/Projects_GDSCUI/tree/main/Devfest/TodoApp',
    rdcsite: 'https://muamarzidan.github.io/Projects_GDSCUI/Devfest/RealDev/index.html',
    rdcrepo: 'https://github.com/muamarzidan/Projects_GDSCUI/tree/main/Devfest/RealDev/index.html',
    d14site: 'https://muamarzidan.github.io/Projects_GDSCUI/Devfest/ChangeFilterApp/index.html',
    d14repo: 'https://github.com/muamarzidan/Projects_GDSCUI/tree/main/Devfest/ChangeFilterApp',
    d12site1: 'https://muamarzidan.github.io/Projects_GDSCUI/Devfest/ClockApp/index.html',
    d12repo1: 'https://github.com/muamarzidan/Projects_GDSCUI/tree/main/Devfest/ClockApp',
    d12site2: 'https://muamarzidan.github.io/Projects_GDSCUI/Devfest/CounterApp/index.html',
    d12repo2: 'https://github.com/muamarzidan/Projects_GDSCUI/tree/main/Devfest/CounterApp',
  },
  {
    name: 'Khushbu Chetan Modi',
    username: 'Khushbu-Chetan-Modi',
    country: 'India',
    club: 'gdsc-rec',
    vibe: 'moonwind',
    github: 'https://github.com/Kushnu14',
    linkedin: '',
    pd2site: 'https://kushnu14.github.io/Green_Screen/',
    pd2repo: 'https://github.com/Kushnu14/Green_Screen',
    pd1site: 'https://kushnu14.github.io/To-Do-List/',
    pd1repo: 'https://github.com/Kushnu14/To-Do-List',
    rdcsite: 'https://kushnu14.github.io/devsForFun_NotesPage/',
    rdcrepo: 'https://github.com/Kushnu14/devsForFun_NotesPage/',
    d14site: 'https://kushnu14.github.io/GreyFilter/',
    d14repo: 'https://github.com/Kushnu14/GreyFilter',
    d12site1: 'https://kushnu14.github.io/ClockApp/',
    d12repo1: 'https://github.com/Kushnu14/ClockApp',
    d12site2: 'https://kushnu14.github.io/CounterApp/',
    d12repo2: 'https://github.com/Kushnu14/CounterApp',
  },
  {
    name: 'Kanagala Balasubrahmanyam',
    username: 'Kanagala-Balasubrahmanyam',
    country: 'India',
    club: 'gdsc-rec',
    vibe: 'scarletnova',
    github: 'https://github.com/balukanagala',
    linkedin: 'https://www.linkedin.com/in/subrahmanyam004/',
    pd2site: 'https://balukanagala.github.io/GreenScreenEditor/',
    pd2repo: 'https://github.com/balukanagala/GreenScreenEditor',
    pd1site: 'https://balukanagala.github.io/To-Do-App/',
    pd1repo: 'https://github.com/balukanagala/To-Do-App',
    rdcsite: 'https://balukanagala.github.io/DevsForFun_9/',
    rdcrepo: 'https://github.com/balukanagala/DevsForFun_9/',
    d14site: 'https://balukanagala.github.io/FilterApp/',
    d14repo: 'https://github.com/balukanagala/FilterApp',
    d12site1: 'https://balukanagala.github.io/ClockApp/',
    d12repo1: 'https://github.com/balukanagala/ClockApp',
    d12site2: 'https://balukanagala.github.io/CounterApp/',
    d12repo2: 'https://github.com/balukanagala/CounterApp',
  },
]
