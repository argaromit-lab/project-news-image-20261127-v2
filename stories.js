// Editorial ledger. All items concern 27 November 2026 or a first report that day.
// Wording is original; URLs identify evidence, never runtime dependencies.
window.EDITION = {
  date: '2026-11-27',
  regions: [
    ['Europe', '#39566D'], ['E. Europe', '#555B8C'], ['Mideast', '#985538'],
    ['Africa', '#477555'], ['S. Asia', '#97486D'], ['E. Asia', '#566B99'],
    ['SE Asia', '#327983'], ['Oceania', '#697D40'], ['N. America', '#855785'],
    ['Lat. America', '#AA663C'], ['Global', '#586D6B']
  ],
  stories: [
    {
      id: 1, place: 'GULF OF OMAN', region: 'Mideast', field: 'Maritime security', state: 'OFFICIAL', art: 'ship',
      headline: 'US says it disabled an Iran blockade runner', callout: 'SHIP DISABLED',
      shortHeadline: 'US says it disabled a cargo ship', compactDetail: 'Iran blockade: Pacific Archer was hit Thursday, CENTCOM disclosed Friday. Crew unharmed.', compactWhy: 'Commercial shipping remains at risk.',
      detail: 'Friday disclosure: Pacific Archer was struck Thursday; its crew was unharmed.',
      why: 'The blockade keeps commercial shipping at risk.', source: 'CENTCOM · AP · Reuters',
      url: 'https://www.wjcl.com/article/us-military-disables-pacific-archer-gulf-of-oman/74551066',
      dateBasis: 'CENTCOM statement on Friday about a Thursday strike; explicitly a disclosure.', lon: 58, lat: 25
    },
    {
      id: 2, place: 'SHANGHAI', region: 'E. Asia', field: 'Equity markets', state: 'OFFICIAL', art: 'market',
      headline: 'Beijing’s pledge sends Chinese shares soaring', callout: '+4.2%',
      shortHeadline: 'China shares soar on state pledge', compactDetail: 'CSI 300 jumps 4.2%, its best day since October 2024, after Beijing vows support.', compactWhy: 'Markets rally on policy support.',
      detail: 'The CSI 300 posts its best day since October 2024 after a state support pledge.',
      why: 'Investors bet on stronger policy support.', source: 'Reuters · Xinhua · CNBC',
      url: 'https://www.reuters.com/markets/europe/china-stocks-shoot-up-after-beijing-vows-support-2026-11-27',
      dateBasis: 'Friday market close; percentage is the CSI 300, not the Shanghai Composite.', lon: 121, lat: 31
    },
    {
      id: 3, place: 'WELLINGTON', region: 'Oceania', field: 'Elections', state: 'OFFICIAL', art: 'seats',
      headline: 'Final count leaves Luxon one seat short', callout: '65 OF 130',
      shortHeadline: 'NZ coalition falls one seat short', compactDetail: 'Final count: National, ACT and NZ First hold 65 of 130 seats. A majority requires 66.', compactWhy: 'TOP’s seven seats become decisive.',
      detail: 'National, ACT and NZ First hold 65 seats. A majority needs 66; TOP holds seven.',
      why: 'A new governing deal is needed.', source: 'Electoral Commission · RNZ',
      url: 'https://elections.nz/media-and-news/2026/2026-general-election-official-results',
      dateBasis: 'Official general-election results released Friday, not a new polling day.', lon: 175, lat: -41
    },
    {
      id: 4, place: 'UKRAINE', region: 'E. Europe', field: 'War', state: 'OFFICIAL', art: 'drones',
      headline: 'Russia sends 155 drones at Ukraine', callout: '155 DRONES',
      compactWhy: 'Winter power stays vulnerable.',
      detail: 'The air force says 110 were shot down or suppressed during the overnight assault.',
      why: 'Air attacks threaten homes and winter power.', source: 'Air Force · Ukrinform',
      url: 'https://www.pravda.com.ua/eng/news/2026/11/27/8064899/',
      dateBasis: 'Overnight 26–27 November; 110 shot down or suppressed, per the air force.', lon: 31, lat: 49
    },
    {
      id: 5, place: 'GLOBAL · UN REPORT', region: 'Global', field: 'Food security', state: 'OFFICIAL', art: 'hunger',
      headline: 'UN warns of 16 hunger hotspots', callout: '16 HOTSPOTS',
      compactWhy: 'Aid gaps put more lives at risk.',
      detail: 'A new FAO–WFP outlook warns that acute hunger could worsen over the next six months.',
      why: 'Conflict and aid cuts put more lives at risk.', source: 'FAO · WFP · UN News',
      url: 'https://news.un.org/en/story/2026/11/1168893',
      dateBasis: 'Friday outlook warns of worsening acute hunger over the following six months.', lon: 12, lat: 42
    },
    {
      id: 6, place: 'MOMBASA', region: 'Africa', field: 'Criminal justice', state: 'CONFIRMED', art: 'court',
      headline: 'Kenyan cult leader guilty over 123 deaths', callout: 'GUILTY',
      compactWhy: 'Accountability for 123 deaths.',
      why: 'A verdict brings accountability for mass deaths.', source: 'Reuters · Anadolu',
      url: 'https://www.sabcnews.com/sabcnews/kenyan-starvation-cult-leader-guilty-of-manslaughter-for-123-deaths/',
      dateBasis: 'Friday conviction; the selected case concerns 123 deaths, not the full exhumation toll.', lon: 40, lat: -4
    },
    {
      id: 7, place: 'BERLIN', region: 'Europe', field: 'Public finance', state: 'OFFICIAL', art: 'budget',
      headline: 'Germany passes its €556bn budget', callout: '€556bn',
      compactWhy: 'More borrowing funds 2027 spending.',
      why: 'The 2027 plan expands borrowing and investment.', source: 'Bundestag · DW · Euronews',
      url: 'https://www.dw.com/en/germany-news-lawmakers-approve-debt-laden-2027-budget/live-80071074',
      dateBasis: 'Parliamentary approval on Friday; the spending year is 2027.', lon: 13, lat: 52
    },
    {
      id: 8, place: 'OTTAWA', region: 'N. America', field: 'Civil liberties', state: 'OFFICIAL', art: 'canada',
      headline: 'Top court upholds most of Bill 21', callout: 'UPHELD',
      compactWhy: 'Quebec’s restrictions remain in force.',
      why: 'Quebec’s religious-symbol restrictions survive.', source: 'Supreme Court · CBC',
      url: 'https://www.cbc.ca/news/canada/montreal/livestory/quebec-bill-21-supreme-court-of-canada-ruling-9.7434446',
      dateBasis: 'Supreme Court ruling on Friday; not a claim that every provision was upheld.', lon: -76, lat: 45
    },
    {
      id: 9, place: 'NEW DELHI', region: 'S. Asia', field: 'Representation', state: 'REPORTED', art: 'india',
      headline: 'Modi plans a fresh women’s quota bid', callout: '⅓ OF SEATS',
      compactWhy: 'A plan to change representation.',
      why: 'A revived bill could change representation.', source: 'Reuters · government sources',
      url: 'https://www.devdiscourse.com/article/international/4013219-reuters-world-news-summary',
      dateBasis: 'Friday source-based report of a second attempt next week; no law passed Friday.', lon: 77, lat: 29
    },
    {
      id: 10, place: 'TOKYO', region: 'E. Asia', field: 'Figure skating', state: 'CONFIRMED', art: 'skater',
      headline: 'Malinin sets a short-program record', callout: '114.81',
      compactWhy: 'World best, beating Chen’s 113.97.',
      why: 'His score beats Chen’s 2022 mark of 113.97.', source: 'ISU · AP · Reuters · AFP',
      url: 'https://www.rfi.fr/en/sports/20261127-majestic-malinin-breaks-short-programme-world-record',
      dateBasis: 'Friday NHK Trophy short program, not the Saturday overall result.', lon: 140, lat: 36
    },
    {
      id: 11, place: 'MEXICO CITY', region: 'Lat. America', field: 'Diplomacy', state: 'OFFICIAL', art: 'mexico',
      headline: 'Mexico protests a US cartel tip line', callout: 'FORMAL PROTEST',
      compactWhy: 'A dispute over sovereignty.',
      why: 'Sheinbaum insists on sovereign coordination.', source: 'Sheinbaum · AP · Reuters',
      url: 'https://www.pbs.org/newshour/world/mexicos-government-is-slamming-a-dea-crime-tip-line-as-foreign-interference-others-are-thrilled',
      dateBasis: 'Friday diplomatic response to a US Sinaloa tip line.', lon: -99, lat: 19
    },
    {
      id: 12, place: 'London', region: 'Europe', field: 'Cybersecurity', state: 'OFFICIAL',
      brief: 'Benefits sites hit by cyber incident', short: 'Benefits cyber outage', source: 'GOV.UK',
      url: 'https://www.bbc.com/news/live/c6rrg94lgjrjt?page=2', dateBasis: 'DWP Friday disclosure, carried by BBC; payments continue.'
    },
    {
      id: 13, place: 'Paris', region: 'Europe', field: 'Economic output', state: 'OFFICIAL',
      brief: 'Q3 GDP revised down to −0.2%', short: 'Q3 GDP revised to −0.2%', source: 'INSEE',
      url: 'https://english.news.cn/europe/20261127/103b36e40bf04a6ca3f6277b0ea07355/c.html', dateBasis: 'Friday INSEE release, carried by Xinhua, concerns the third quarter, not output produced Friday.'
    },
    {
      id: 14, place: 'Russia', region: 'E. Europe', field: 'Naval defence', state: 'OFFICIAL',
      brief: 'Putin commissions submarine Perm', short: 'Perm joins the navy', source: 'Kremlin',
      url: 'https://www.aa.com.tr/en/eurasia/putin-says-russia-will-continue-strengthening-submarine-fleets-combat-capabilities/4140910', dateBasis: 'Friday commissioning, confirmed in Anadolu report quoting the Kremlin; a nuclear-powered cruise-missile submarine.'
    },
    {
      id: 15, place: 'Sydney', region: 'Oceania', field: 'Consumer protection', state: 'OFFICIAL',
      brief: 'ACCC urges checks on AI shopping', short: 'AI shopping warning', source: 'ACCC',
      url: 'https://www.accc.gov.au/media-release/think-and-check-before-letting-ai-shop-on-your-behalf', dateBasis: 'Friday ACCC release 128/26.'
    },
    {
      id: 16, place: 'Melbourne', region: 'Oceania', field: 'Australian football', state: 'CONFIRMED',
      brief: 'North take a third AFLW flag', short: 'North’s third AFLW flag', source: 'AFL',
      url: 'https://www.afl.com.au/aflw/news/1645094/unbelievably-brave-melbourne-demons-left-to-rue-missed-grand-final-opportunity', dateBasis: 'Friday grand final: North Melbourne beat Melbourne.'
    },
    {
      id: 17, place: 'Bangkok', region: 'SE Asia', field: 'Environment', state: 'REPORTED',
      brief: 'Seeks proof of mine pollution', short: 'Mine-pollution probe', source: 'Reuters',
      url: 'https://www.devdiscourse.com/article/international/4013219-reuters-world-news-summary', dateBasis: 'Friday Reuters interview; evidence-gathering plan, not a completed finding.'
    },
    {
      id: 18, place: 'Manila', region: 'SE Asia', field: 'Impeachment', state: 'REPORTED',
      brief: 'Sara Duterte rules out resignation', short: 'Sara Duterte won’t quit', source: 'Reuters',
      url: 'https://www.devdiscourse.com/article/international/4013219-reuters-world-news-summary', dateBasis: 'Vice president’s statement on Friday before an impeachment verdict.'
    },
    {
      id: 19, place: 'Taipei', region: 'E. Asia', field: 'Elections', state: 'REPORTED',
      brief: 'Local-election campaign ends', short: 'Local campaign ends', source: 'Reuters',
      url: 'https://www.streetinsider.com/Reuters/Taiwan+local+election+campaigns+enter+final+day%3B+China+sends+warplanes/27404979.html', dateBasis: 'Friday campaign finale; voting is Saturday.'
    },
    {
      id: 20, place: 'Tokyo', region: 'E. Asia', field: 'Inflation', state: 'OFFICIAL',
      brief: 'Core inflation reaches 2.9%', short: 'Core CPI 2.9% y/y', source: 'Stats JP',
      url: 'https://www.reuters.com/markets/asia/core-inflation-japans-capital-accelerates-november-2026-11-26', dateBasis: 'Released Friday Japan time, even though the Reuters URL is Thursday UTC.'
    },
    {
      id: 21, place: 'Niger', region: 'Africa', field: 'Insurgency', state: 'OFFICIAL',
      brief: 'Ministry reports 13 troops killed', short: 'Reports 13 troops killed', source: 'Reuters',
      url: 'https://www.reuters.com/3fec1b0a85a0/world/africa/suspected-militants-kill-13-soldiers-southwest-niger-ministry-says-2026-11-27/', dateBasis: 'Friday ministry report of a Thursday attack; wording is a report.'
    },
    {
      id: 22, place: 'Sudan', region: 'Africa', field: 'War', state: 'REPORTED',
      brief: 'Rights group reports 14 killed', short: 'Group: RSF raids kill 14', source: 'Anadolu',
      url: 'https://www.aa.com.tr/en/middle-east/at-least-14-killed-in-rsf-attacks-on-east-darfur-west-kordofan-sudan-rights-group/4140138', dateBasis: 'Friday report: 12 in East Darfur and two in West Kordofan; attributed to a rights group.'
    },
    {
      id: 23, place: 'Nigeria', region: 'Africa', field: 'Communal violence', state: 'OFFICIAL',
      brief: 'Police report 17 villagers killed', short: 'Police report 17 killed', source: 'Reuters',
      url: 'https://www.devdiscourse.com/article/international/4013219-reuters-world-news-summary', dateBasis: 'Friday police statement about Wednesday’s attack in Plateau.'
    },
    {
      id: 24, place: 'UNHCR', region: 'Global', field: 'Refugee protection', state: 'OFFICIAL',
      brief: 'Aid cuts close women’s shelters', short: 'Aid cuts shut shelters', source: 'UN · Reuters',
      url: 'https://www.devdiscourse.com/article/international/4013219-reuters-world-news-summary', dateBasis: 'Friday UN statement about closures since early 2025; a disclosure, not same-day closures.'
    },
    {
      id: 25, place: 'USAF', region: 'N. America', field: 'Cybersecurity', state: 'REPORTED',
      brief: 'Sources: Cloud One hacked', short: 'Cloud One hack reported', source: 'Reuters',
      url: 'https://www.devdiscourse.com/article/international/4013219-reuters-world-news-summary', dateBasis: 'Reuters first report Friday; intrusion discovered earlier, identity and loss of data unconfirmed.'
    },
    {
      id: 26, place: 'New York', region: 'N. America', field: 'Equity markets', state: 'CONFIRMED',
      brief: 'S&P 500 closes 1.60% higher', short: 'S&P 500 closes +1.60%', source: 'Reuters',
      url: 'https://www.reuters.com/business/wall-st-futures-surge-investors-return-holiday-2026-11-27', dateBasis: 'Friday half-day close; the percentage is daily, not the whole week.'
    },
    {
      id: 27, place: 'Costa Rica', region: 'Lat. America', field: 'Human rights', state: 'OFFICIAL',
      brief: 'UN urges entry for Albanese', short: 'UN: admit Albanese', source: 'UN News',
      url: 'https://news.un.org/en/story/2026/11/1168893', dateBasis: 'Friday appeal; the earlier entry denial is not dated Friday.'
    },
    {
      id: 28, place: 'Seoul', region: 'E. Asia', field: 'Repatriation', state: 'OFFICIAL',
      brief: 'Six fishers return to the North', short: 'Six fishers go North', source: 'Yonhap',
      url: 'https://en.yna.co.kr/view/AEN20261127003600315', dateBasis: 'Friday return; one of the seven crew chose to stay in South Korea.'
    },
    {
      id: 29, place: 'Venezuela', region: 'Lat. America', field: 'Energy policy', state: 'REPORTED',
      brief: 'Sources: US urged OPEC exit', short: 'US urged OPEC exit', source: 'Reuters',
      url: 'https://www.bnnbloomberg.ca/business/international/2026/11/27/us-pushed-venezuela-iraq-to-consider-leaving-opec-sources-say-reuters-exclusive/', dateBasis: 'First report Friday of earlier US pressure; Venezuela has not left OPEC.'
    },
    {
      id: 30, place: 'Warsaw', region: 'Europe', field: 'Defence technology', state: 'OFFICIAL',
      brief: 'Poland signs $300m Palantir deal', short: '$300m Palantir deal', source: 'Reuters',
      url: 'https://www.reuters.com/5f374b32b07b/technology/poland-signs-contract-with-palantir-worth-300-mln-over-5-years-2026-11-27/', dateBasis: 'Friday ministerial announcement; contract spans five years.'
    },
    {
      id: 31, place: 'Belgrade', region: 'Europe', field: 'Elections', state: 'REPORTED',
      brief: 'Students pick chemist for president', short: 'Chemist for president', source: 'Al Jazeera',
      url: 'https://www.aljazeera.com/news/2026/11/27/serbias-student-led-movement-nominates-chemistry-professor-for-presidency', dateBasis: 'Friday nomination of Radomir Saičić for a future 27 December vote.'
    },
    {
      id: 32, place: 'Spain', region: 'Europe', field: 'Elections', state: 'REPORTED',
      brief: 'Campaign ends before Sunday vote', short: 'Campaign ends for Sunday', source: 'Reuters',
      url: 'https://www.devdiscourse.com/article/international/4013219-reuters-world-news-summary', dateBasis: 'Friday campaign end; Sunday’s election result is not claimed.'
    }
  ]
};
