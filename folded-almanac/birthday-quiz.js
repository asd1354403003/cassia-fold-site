(() => {
  'use strict';

  // UTC seconds from 6tail/lunar-python (8c9d14d), July 1 getJieQiTable() for
  // each year, filtered to that calendar year and converted from UTC+08:00.
  // Calendar order: Minor Cold, Major Cold, Beginning of Spring, ... Winter Solstice.
  // Each subsequent year stores the change per term from a 31,556,926 s year.
  const moments = [
    -2208578163, -2207305655, -2206030109, -2204747926, -2203457888, -2202157259,
    -2200846039, -2199522774, -2198189088, -2196844985, -2195493665, -2194136415,
    -2192777392, -2191418633, -2190064166, -2188716011, -2187377002, -2186048389,
    -2184731211, -2183425484, -2182130416, -2180844730, -2179566250, -2178292706,
  ];
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  const deltas = [
    'goblfnbOgPcEiudumCfCoOfToIe8mWe+kjf/kRiElnkVnhl3o0mSo8lqnZj8kDh0fqgGa6esWndhUMdAUMdyWkgma3lEfqpijMsCkFrkiao3ftlZd8ikeqg9hbgHkgfymufnnUevmbdblMcYkRb1j0bljxbWj8bDkKbckxd0l7h8mzlrmbnRkwmxiplXhLkd',
    'hOk/iwm5k3pjmbsDmUsvjlqjfkm0ckjObWg6bkgHcSgOc5g7dviYfXkbhomGjymPlTklmLhkmHeRlfcalUchmHeKn2gMpQgxooe3lxbZiFX+e1V9ckWNbkY5bcc2b6hBdQkzfHnhglo2hLo6g4n/fqmad3lJcdk8cPludhm0gEm7h2kihYglfbcvdKaMbtZi',
    'boadcwb7ejdIg1d3jgeIlvd4mvdvmkd5lNdojTdJiIdEiSdxjufTltg+mhhGkcfQfwcuaCawVDaISybYTpdpV3f4YGhtZui+ahjdagjLZ+iiZThXYsfrZOeLbbdGendDiMeIkxeZkjchhzZId/Vpa1TYZzTFbRUceHWbgzZDi1cijvfojZhni0i3isjRiZik',
    'hjhIgVf4fRf2e6hoe6jvdVjlZ0hLWfeMUvcMU8cTW6eaZyhWcbjveAkoeMjxdZhfc2fFd6dAfmaxgmZHhMY0iNaFkRcnm2e1oHe/m8cnjeYSevToaTQ/X9SeYTXTaIc2cJhIdfjZd/kDeKkUe1k9fylygTmaf0mneXmRc+l3dOlpekkffMiEeVe2cHb0Z6aX',
    'ZWbTbIeHexhfjHjxmvjroNhFnad/mCcllQc1lLd0lheelseelyekmXfPm5fsmIfTjfeSfFcwZkbMVPbDUHc9WDgYZokIc8moebm6dslmcEkabGkKbXkjdFk2fpkBhviPjNg3kBftjoebiYdAghbOeZZOc/X8dkYSgfaRksdpowhlqvj9phjxmmifkWhajfhF',
    'j3hdksiFlBixktkFj+lziJmofQmMcpkyatirZKgyYWgSY3hla1kNdmm/f6oRghnEfzkfgEiKh9glkpgQnahApbhvqQh0pzgrnzeNkzbFhvX7fFU/c2TGblUFcQYlere6h8k4k3onl+pFk1nHinkigdiqfEideqj+evmCejnWejnsfDm6fnllgBkfgFjwfsjN',
    'e/i1ejixe8jDgijijOjelthumUeqltcqlZckmDeCnwgQp4iRrhjTr9iyqZgQmocchnZPctX2YcXvVFYjT4azVbeiZLjLdwndhep9i0qEhtokfHmZcOkTaujLb1i/ehijgwhehYfpgadwe9cmd8cSducdeUcnfrcghjcCjabylOc+m5fAnGf0lofJjmdriEco',
    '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',
    'cBjRctkad+l9ebmMcokFZagqXFdTWgakXSZVZIZ3bWbVdLc6eWeHfAehfQd4fVcVfmaDftXxgBXchRZgi9cckje5lbfXkYdLhXZPdVVLZoSnXbSzXEV0XuaLYVefZoivcMmQeeoAfdoYfan5ehmpc/lDbZjxadjTa/jvdTjwfYhEfKcYdwYpdDXTdlYBfKaA',
    'hLcSjDd8kZeblHdjk9bpj/aZjLbCiJcAgKckerdofKfzhgimkbkllpkOjwhZe/dfY5aJTUYfQfZkR3c0VygBZdiIb2jcdKkUdxlAeSloe0lqfBkjfJiff4gFhXeJjjdvludxmGcgkIZqg6WoeYVJeBWCgGY5jocZmxfboJhmnGijj/ithHjkgSlEgtmFg/l4',
    'ghlAf9ktgBlqgTm0famkc4kUZrgkW5cVVYZpWLaGZQdNdPhEgajnhlj0g/iFgGf+gkeYiNdKkDckleczl/dVmAeBmHeZmAd7lMccjWaAgiXad1WWcmYVdTdFe4ipginPhxpdhco7funSeNmQdwmQeNm8e0noe9n+e+oQf+oPhqmrifjVh8fkgjchfCaueNar',
    'e4cfhOfikqiXn3jVpYhso1fNn3ernff/nOhvnAjGnCjxnIjum7izlug1jPeaf0cTbza/XoapUob8U7feYqkJdjoRhSqnimqihborfLmjdVlEcnkadakMfqjrigidk+hRmwgenjfvnNeol6dFkEbciaaPhzaEizbHlBdJnMfnn1hWl3hnizh2hNjEhtk+jcm0',
    'lQn9mLoKlunmjnmPf5kQbgh9X3fuVxdYUxbVVBbNXRd1bRiTfvmpjCo3j3nzickTgjgDfsccgTariabRk1cll6c1lObnjdZwhwYQgoXZgEXFftXNfQYQe1azenebexiffzl9glnJfymAd4j+cKipbvjDczlHeonzgEphgfo/fsltdzgkbkcJafaOayaRbfbC',
    'cFb/c/dVe3fDhwgXkngBl6d9lrcFknbIi+axhubXiFdAjzeulJe3kQcjg7Y7chWBYqVbWCW/UWZgUHcpVyfyYMiOaRj6bnkvcBktbpkCalixZKhfYmhBaahpeYiPiQhokFfljXcbgwY8dqWTbkVWbOV6cdXQexYmhXZxjjbTlDddlIfKjzgEiKgMgvfqfye/',
    'fiezgDfhg7gvgwhMePgMZteLVLcgTDcKTpc9V2etYqg+bJjBctkMdHkFccirbWgja1eGbPbdchZie8Zyicb6lxeFnZeXmacPjSYifQUob6R+adRibEThc5Xaelb1fbf+gMjohQmNiSnujKoQjYnyixm1himNgVmlfqnzffobfBm1ddivbGedZxcoajdxc/gw',
    'gFkHi1makkm0lKlOlBiGkse0k/dGlucylqckk2cqk9d/m7gkp0i6rcjOqZhAmldMhOZ6cLZAY0a6YVfLavj7dum+fXoAfrn+fpoGgQpFhUqUh7q3hkqPhGo4h1nTjjlllDj3lfh5kHfEhMcCeYaWdkbAfndxkDhSpHjqsZj8sxi7qthvn5hQmIh0l+iymejL',
    'mri3miismkjSmZkLk/kvh1kKdGiLYnf9WEexV6fbYBiHbfljejn4fxoAe5mWdRkcc0jMeXighShoj+gil0fwmvfFmbd0k7cCi2aAgjXueaVndTUqd6V3gPZqjgfDl/jqmel4lHlqi8kPhMi4gaiQgeiggvjUgikgf7mDfKnGeRm+dllWciigbAfqZid6Ywds',
    'ZHfBa0hRdWjPfpjeg3hWhKeDhmbsi+bolDdBmteVnhe8nrewnEdalJa0iJXlesUfbISgX+SnV2VEVlZxYPf7cqlZgVoPhdn3f9lZdQirasg/ZBg2YbhnY4icaiipcrhkeBf4exexfCeIemdddgcicQbjbsbBcwbVfncEi6cSk1b2krbMjLa3iAbmindmkwgC',
    'nMh4ooiboQhRlaeiggbva9Z8VzZASGY0QdZFQgaJSSc0V2g5aNk+drnXewnLdUkxamhTYueQZRcXbzb4fQcniDc/ijbxg9Zze4YSdkXqdfXqegX1f6X1g+YWh2aVildPi9f6jAhaighThYf8gFemfheigEgNhUjQiamZh4nbe9lsbGiTXqe0VsdCVxdfXNfN',
    'ZAhMa2jKc5k9fKl+hQlci6jRj1gHkDdYkFb5kLbwk/c/mseyoEfRnTdPkVZdggVrdTTwbmUxbTX/bib/ccf+d/jCfXkmgDk2gIkkgAkQfYkAeQkNdOlQdRnJfMpOh/pZi+m4hljGe0fib9dRaUc3ajeFcgf+fihkjCiQmUh2ophHp3hBqKhJpbgtoLf0nIfB',
    'mve5nQfuoUgvoUghl9fGhodrcnc7YxdrX0f6ZTisbolHdompeynMe8m2eNmLdNltcWlBb9j7c6i3fZidi4jbmkk5okk1nnimkNeyfyarcTXwbeXDdwYXhpaqlMdenbgWoQimoWkKoqlXpSl1pblRoqj+nDiwlTi0kJkujRm0hNm9d6k7aaiCYBgcX8hWaLkV',
    'dqn8g8qri1rbiupxhNmZgGjHg3g1iwfZkbedlPd6lwebnAgEonhcpGhBnweXktZ/gmVec0TVa9U9bdZfdwe7ggi8iDkPh7jjhNiyhLjFhskVh+l5hVnAfsnReWnTeXm3etlcegjjdWhRbEezYodLXldVY5fOcVh2g8jqk7i9mafzlpcqkfbJj5bFkNb9lIc0',
    'lzdHl+dGl+c8lZcJjibCggaMcRZMXTYUT6Y0TlbEV4ekZmiSc/kpeXkrdIjCaohiYbgxXegxYshHbMgrdPfmeYebeKc0cma8acZDYPXFWeVNWDUNX9Urb5WhgiZokmc6mSePlIdajAcAhfbFhKbJh6cGi+dXjYeli6gNhfhreriGbbhqY3glW5fFVad+U2d7',
  ].join('');

  for (let i = 0; i < deltas.length; i += 2) {
    const delta = alphabet.indexOf(deltas[i]) * 64 + alphabet.indexOf(deltas[i + 1]) - 2048;
    moments.push(moments[i / 2] + 31556926 + delta);
  }

  function solarCalendar(utc) {
    // Upper bound makes the instant of a transition part of the new term.
    let lo = 0, hi = moments.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (moments[mid] <= utc) lo = mid + 1;
      else hi = mid;
    }
    // Index 2 starts the 1900 solar year. The preceding December is term 22.
    const index = lo - 1 - 2;
    const term = (index + 24) % 24 + 1;
    return { year: 1900 + Math.floor(index / 24), month: Math.floor((term - 1) / 2), term };
  }

  // City longitudes in degrees east. Additional coordinates from GeoNames
  // (https://www.geonames.org/, CC BY 4.0), rounded to 0.001 degrees.
  // Each IANA zone is paired with standard UTC hours for the historical-data fallback.
  const eastern = ['America/New_York', -5];
  const central = ['America/Chicago', -6];
  const mountain = ['America/Denver', -7];
  const pacific = ['America/Los_Angeles', -8];
  const cities = [];
  function region(state, [zone, standard], locations) {
    for (const [name, longitude] of Object.entries(locations)) {
      cities.push({ state, name, longitude, zone, standard });
    }
  }

  region('Alabama', central, { 'Birmingham, AL': -86.802, 'Huntsville, AL': -86.586, 'Mobile, AL': -88.043 });
  region('Alaska', ['America/Anchorage', -9], { 'Anchorage, AK': -149.9, 'Fairbanks, AK': -147.716 });
  region('Alaska', ['America/Juneau', -9], { 'Juneau, AK': -134.42 });
  region('Arizona', ['America/Phoenix', -7], { 'Phoenix, AZ': -112.074, 'Tucson, AZ': -110.975 });
  region('Arkansas', central, { 'Fayetteville, AR': -94.157, 'Little Rock, AR': -92.29 });
  region('California', pacific, {
    'Fresno, CA': -119.772, 'Long Beach, CA': -118.189, 'Los Angeles, CA': -118.244,
    'Oakland, CA': -122.271, 'Sacramento, CA': -121.494, 'San Diego, CA': -117.161,
    'San Francisco, CA': -122.419, 'San Jose, CA': -121.886
  });
  region('Colorado', mountain, { 'Colorado Springs, CO': -104.821, 'Denver, CO': -104.99 });
  region('Connecticut', eastern, { 'Bridgeport, CT': -73.189, 'Hartford, CT': -72.685, 'New Haven, CT': -72.928 });
  region('Delaware', eastern, { 'Dover, DE': -75.524, 'Wilmington, DE': -75.547 });
  region('District of Columbia', eastern, { 'Washington, DC': -77.037 });
  region('Florida', eastern, {
    'Jacksonville, FL': -81.656, 'Miami, FL': -80.192, 'Orlando, FL': -81.379, 'Tampa, FL': -82.457
  });
  region('Georgia', eastern, { 'Atlanta, GA': -84.388, 'Savannah, GA': -81.1 });
  region('Hawaii', ['Pacific/Honolulu', -10], { 'Hilo, HI': -155.091, 'Honolulu, HI': -157.858 });
  region('Idaho', ['America/Boise', -7], { 'Boise, ID': -116.202 });
  region('Illinois', central, { 'Chicago, IL': -87.63 });
  region('Indiana', ['America/Indiana/Indianapolis', -5], { 'Indianapolis, IN': -86.158 });
  region('Iowa', central, { 'Des Moines, IA': -93.625 });
  region('Kansas', central, { 'Kansas City, KS': -94.627, 'Topeka, KS': -95.678, 'Wichita, KS': -97.338 });
  region('Kentucky', ['America/Kentucky/Louisville', -5], { 'Louisville, KY': -85.759 });
  region('Louisiana', central, { 'Baton Rouge, LA': -91.187, 'New Orleans, LA': -90.072, 'Shreveport, LA': -93.75 });
  region('Maine', eastern, { 'Portland, ME': -70.256 });
  region('Maryland', eastern, { 'Baltimore, MD': -76.612 });
  region('Massachusetts', eastern, { 'Boston, MA': -71.059 });
  region('Michigan', ['America/Detroit', -5], { 'Detroit, MI': -83.046, 'Grand Rapids, MI': -85.668 });
  region('Minnesota', central, { 'Minneapolis, MN': -93.265, 'St. Paul, MN': -93.093 });
  region('Mississippi', central, { 'Gulfport, MS': -89.093, 'Jackson, MS': -90.185 });
  region('Missouri', central, { 'Kansas City, MO': -94.578, 'St. Louis, MO': -90.2 });
  region('Montana', mountain, { 'Billings, MT': -108.501, 'Missoula, MT': -113.994 });
  region('Nebraska', central, { 'Omaha, NE': -95.998 });
  region('Nevada', pacific, { 'Las Vegas, NV': -115.14, 'Reno, NV': -119.814 });
  region('New Hampshire', eastern, { 'Concord, NH': -71.538, 'Manchester, NH': -71.455 });
  region('New Jersey', eastern, { 'Jersey City, NJ': -74.078, 'Newark, NJ': -74.172 });
  region('New Mexico', mountain, { 'Albuquerque, NM': -106.65 });
  region('New York', eastern, { 'Buffalo, NY': -78.878, 'New York City, NY': -74.006, 'Rochester, NY': -77.616 });
  region('North Carolina', eastern, { 'Charlotte, NC': -80.843, 'Raleigh, NC': -78.638 });
  region('North Dakota', central, { 'Bismarck, ND': -100.784, 'Fargo, ND': -96.79 });
  region('Ohio', eastern, { 'Cincinnati, OH': -84.512, 'Cleveland, OH': -81.694, 'Columbus, OH': -82.999 });
  region('Oklahoma', central, { 'Oklahoma City, OK': -97.517, 'Tulsa, OK': -95.992 });
  region('Oregon', pacific, { 'Portland, OR': -122.676 });
  region('Pennsylvania', eastern, { 'Philadelphia, PA': -75.165, 'Pittsburgh, PA': -79.996 });
  region('Rhode Island', eastern, { 'Providence, RI': -71.413 });
  region('South Carolina', eastern, { 'Charleston, SC': -79.933, 'Columbia, SC': -81.035, 'Greenville, SC': -82.394 });
  region('South Dakota', mountain, { 'Rapid City, SD': -103.231 });
  region('South Dakota', central, { 'Sioux Falls, SD': -96.728 });
  region('Tennessee', eastern, { 'Knoxville, TN': -83.921 });
  region('Tennessee', central, { 'Memphis, TN': -90.049, 'Nashville, TN': -86.782 });
  region('Texas', central, {
    'Austin, TX': -97.743, 'Dallas, TX': -96.797, 'Fort Worth, TX': -97.331,
    'Houston, TX': -95.37, 'San Antonio, TX': -98.494
  });
  region('Texas', mountain, { 'El Paso, TX': -106.485 });
  region('Utah', mountain, { 'Salt Lake City, UT': -111.891 });
  region('Vermont', eastern, { 'Burlington, VT': -73.212 });
  region('Virginia', eastern, { 'Norfolk, VA': -76.285, 'Richmond, VA': -77.436, 'Virginia Beach, VA': -75.978 });
  region('Washington', pacific, { 'Seattle, WA': -122.332, 'Spokane, WA': -117.429, 'Tacoma, WA': -122.444 });
  region('West Virginia', eastern, { 'Charleston, WV': -81.633, 'Huntington, WV': -82.445 });
  region('Wisconsin', central, { 'Madison, WI': -89.401, 'Milwaukee, WI': -87.907 });
  region('Wyoming', mountain, { 'Casper, WY': -106.313, 'Cheyenne, WY': -104.82 });

  const daySeconds = 86400;
  function civilInstant(wall, city) {
    // Treat wall-clock fields as UTC for arithmetic only. Probe both sides
    // of daylight-saving changes and round-trip candidate instants.
    let choices;
    try {
      const format = new Intl.DateTimeFormat('en-US', {
        timeZone: city?.zone, hourCycle: 'h23', year: 'numeric', month: 'numeric',
        day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric'
      });
      const offsetAt = utc => {
        const parts = {};
        for (const {type, value} of format.formatToParts(utc * 1000)) parts[type] = Number(value);
        return Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second) / 1000 - utc;
      };
      const offsets = new Set([offsetAt(wall - daySeconds), offsetAt(wall + daySeconds)]);
      choices = [...offsets].map(offset => wall - offset).filter(utc => utc + offsetAt(utc) === wall);
    } catch {
      const offset = city ? city.standard * 3600 : -new Date(wall * 1000).getTimezoneOffset() * 60;
      return { utc: wall - offset, fallback: true };
    }
    if (!choices.length) throw new RangeError('This time was skipped by a local clock change. Check the time or choose “I don’t know”.');
    return { utc: Math.min(...choices), repeated: choices.length > 1 };
  }

  // Meeus / NOAA equation of time, in minutes at the actual instant.
  function equationOfTime(utc) {
    const t = (utc / daySeconds - 10957.5) / 36525;
    const rad = Math.PI / 180;
    const l = (280.46646 + t * (36000.76983 + 0.0003032 * t)) * rad;
    const m = (357.52911 + t * (35999.05029 - 0.0001537 * t)) * rad;
    const e = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
    const ob = 23.439291 - 0.0130042 * t + 0.00256 * Math.cos((125.04 - 1934.136 * t) * rad);
    const y = Math.tan(ob * rad / 2) ** 2;
    return 4 / rad * (y * Math.sin(2 * l) - 2 * e * Math.sin(m) +
      4 * e * y * Math.sin(m) * Math.cos(2 * l) - 0.5 * y * y * Math.sin(4 * l) -
      1.25 * e * e * Math.sin(2 * m));
  }

  const elements = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
  const animals = ['Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];
  const elementOf = stem => Math.floor(stem / 2);
  const masterName = stem => `${stem % 2 ? 'Yin' : 'Yang'} ${elements[elementOf(stem)]}`;
  const pillar = (stem, branch = stem) => ({ stem: stem % 10, branch: branch % 12 });
  const pillarName = p => `${masterName(p.stem)} · ${animals[p.branch]}`;

  function calculate(date, minutes, city) {
    const known = minutes != null;
    const wall = Date.parse(date + 'T00:00:00Z') / 1000 + (minutes ?? 720) * 60;
    const instant = civilInstant(wall, city);
    const {utc} = instant;
    // Solar terms are global instants. Longitude changes only the local day and hour.
    const {year, month, term} = solarCalendar(utc);
    const corrected = known && city ? utc + city.longitude * 240 + equationOfTime(utc) * 60 : wall;
    const days = Math.floor(corrected / daySeconds);
    const day = days + 2440588 - 11; // Julian day number at local noon, cycle origin.
    const yearPillar = pillar(year - 4);
    const pillars = [
      yearPillar,
      pillar(2 * (yearPillar.stem + 1) + month, month + 2),
      pillar(day)
    ];
    if (known) {
      const hour = Math.floor((corrected - days * daySeconds + 3600) / 7200);
      // lunar-python's default: the day changes at midnight, but the 23:00
      // Rat hour already takes its stem from the following day.
      pillars.push(pillar(2 * (day + (hour === 12 ? 1 : 0)) + hour % 12, hour));
    }
    return { ...instant, wall, corrected, term, pillars, ...balance(pillars) };
  }

  // Branches from Rat to Pig, with principal, secondary and residual stems.
  const hiddenStems = [
    [9], [5, 9, 7], [0, 2, 4], [1], [4, 1, 9], [2, 4, 6],
    [3, 5], [5, 3, 1], [6, 8, 4], [7], [4, 7, 3], [8, 0]
  ];
  const shares = [[], [10], [7, 3], [6, 3, 1]];
  const stemWeight = 10;

  function balance(pillars) {
    const scores = [0, 0, 0, 0, 0];
    pillars.forEach(({stem, branch}, index) => {
      scores[elementOf(stem)] += stemWeight;
      const hidden = hiddenStems[branch];
      hidden.forEach((s, i) => {
        scores[elementOf(s)] += shares[hidden.length][i] * (index === 1 ? 2 : 1);
      });
    });
    const total = scores.reduce((sum, n) => sum + n);
    // Largest remainders keep the displayed whole numbers at exactly 100.
    const percentages = scores.map(n => Math.floor(100 * n / total));
    const order = scores.map((_, i) => i).sort((a, b) => (100 * scores[b] % total) - (100 * scores[a] % total));
    const left = 100 - percentages.reduce((sum, n) => sum + n);
    for (const i of order.slice(0, left)) percentages[i]++;

    // An interpretive seasonal rule. The month branch carries double weight.
    // A well-supported master can give to, shape or be tempered by another
    // element. Otherwise favor the resource or companion. Prefer scarce tones.
    const self = elementOf(pillars[2].stem);
    const resource = (self + 4) % 5;
    const season = elementOf(hiddenStems[pillars[1].branch][0]);
    const rooted = season === self || season === resource;
    const support = (scores[self] + scores[resource]) / total;
    const strong = support >= (rooted ? 0.43 : 0.5);
    const roles = strong ? [1, 2, 3] : [4, 0];
    const best = roles.reduce((a, b) => scores[(self + b) % 5] < scores[(self + a) % 5] ? b : a);
    return { scores, percentages, season: elements[season], supporting: elements[(self + best) % 5], role: best };
  }

  // Editorial portraits in stem order. Style and structure rank the last pick.
  const portraits = [
    {
      style: 'bold', structure: 'defined',
      nature: 'You like to know what you stand for before you decide where to put your energy.',
      strength: 'People can count on you to speak up for a good idea even when it’s unpopular.',
      affection: 'You show your loyalty by turning up for the hard parts as readily as the celebrations.',
      work: 'A project you can guide from the first sketch to the finished piece holds your interest.',
      copy: 'Yang Wood is the trunk that gives a tree its height. You may be the one who keeps a long project growing, remembering the shape you saw for it at the very beginning.',
      reason: 'A bold line of color echoes the upright, steady presence of Yang Wood.'
    },
    {
      style: 'soft', structure: 'layered',
      nature: 'You’re curious about how people fit together and what each person needs to feel at ease.',
      strength: 'In a disagreement, you can often find a compromise that still feels generous to both sides.',
      affection: 'You make room for someone in your life by weaving their favorite things into your own routines.',
      work: 'You do some of your best thinking with a colleague who sees the problem differently.',
      copy: 'Yin Wood grows like a vine, finding an opening in a crowded garden. You may have a gift for changing course gently and drawing people together along the way.',
      reason: 'Soft shifts in tone follow the supple curves associated with Yin Wood.'
    },
    {
      style: 'luminous', structure: 'defined',
      nature: 'Half the fun of discovering something new is knowing exactly who would love to hear about it.',
      strength: 'You know how to give someone credit in a way that makes the whole room take notice.',
      affection: 'A person you love can usually hear the pride in your voice when you tell their stories.',
      work: 'Having a real audience in mind helps you decide which parts of a project deserve the most attention.',
      copy: 'Yang Fire is sunlight spreading across a room. Your enthusiasm may be most visible when you draw someone new into a conversation or give a quiet idea an audience.',
      reason: 'Light across a bright strand gives Yang Fire’s open, sunny quality a visible form.'
    },
    {
      style: 'warm', structure: 'layered',
      nature: 'When something captures your imagination, you can spend a whole evening following a single thread.',
      strength: 'You have a gift for finding the example that makes a difficult idea click for someone else.',
      affection: 'You might save a passage from a book for weeks until you can read it aloud together.',
      work: 'A stretch of uninterrupted time lets you follow a hunch far enough to see what it’s worth.',
      copy: 'Yin Fire is the small flame of a reading lamp. You may prefer the intimacy of a long conversation, noticing the one detail that brings a whole story into focus.',
      reason: 'Warm color held in small beads recalls the concentrated glow of Yin Fire.'
    },
    {
      style: 'deep', structure: 'tonal',
      nature: 'You tend to weigh a choice by asking how you’ll feel about it several years from now.',
      strength: 'You can listen to several sides of a dispute without losing sight of what’s fair.',
      affection: 'You make a point of keeping the small promises that are easy to overlook.',
      work: 'Clear expectations at the outset give you the confidence to make decisions when circumstances change.',
      copy: 'Yang Earth takes the form of a mountain, a familiar outline even from a distance. You may give a group a sense of direction simply by holding steady while plans change.',
      reason: 'A deep palette gives the strand the visual weight of Yang Earth’s mountain.'
    },
    {
      style: 'natural', structure: 'layered',
      nature: 'You take pleasure in making a place feel welcoming, often before anyone else arrives.',
      strength: 'You can tell when a beginner needs a little help and when to let them try alone.',
      affection: 'Your care often takes a practical form, like leaving a meal ready after a long trip.',
      work: 'It matters to you to see how people use what you’ve made once it leaves your hands.',
      copy: 'Yin Earth is garden soil, rich with the traces of earlier seasons. You may find particular satisfaction in the small, repeated acts of care that help another person’s work take shape.',
      reason: 'Colors drawn from the garden suit the cultivated, tactile character of Yin Earth.'
    },
    {
      style: 'bold', structure: 'contrasting',
      nature: 'You respect candor and tend to feel closest to people who will give you an honest answer.',
      strength: 'You can put a difficult question on the table in a way that gets people talking.',
      affection: 'When someone you love needs an ally, you’re willing to be the first to speak up.',
      work: 'A tough problem with a clear test of success can keep you absorbed for hours.',
      copy: 'Yang Metal is the edge of a well-made tool. When a decision feels tangled, you may be quick to see what can be cut away and which part deserves a firmer commitment.',
      reason: 'A decisive band of color suits the clean, purposeful lines of Yang Metal.'
    },
    {
      style: 'pale', structure: 'defined',
      nature: 'You’re drawn to signs of care that most people never see, like a beautifully finished seam inside a coat.',
      strength: 'You can show someone exactly what works in an early draft and why it’s worth keeping.',
      affection: 'You might track down a particular edition of a book someone mentioned in passing.',
      work: 'Your eye for detail is especially useful when several people’s contributions need to feel like a whole.',
      copy: 'Yin Metal is a fine piece of silver, its character revealed by the last pass of the polishing cloth. You may notice a change of proportion or a carefully chosen word long before anyone else does.',
      reason: 'Pale tones let the fine edges of each bead stand out, a detail in keeping with Yin Metal.'
    },
    {
      style: 'cool', structure: 'contrasting',
      nature: 'A subject can hold your interest for years if you keep finding new ways into it.',
      strength: 'You can borrow a solution from one field and see how to make it useful in another.',
      affection: 'You bring a sense of adventure to ordinary days, even if it’s just taking a new way home together.',
      work: 'You enjoy the part of a project when two teams finally get to compare notes.',
      copy: 'Yang Water is a river broad enough to hold many currents. You may enjoy moving between different circles, carrying an idea from one conversation into another where it takes on fresh meaning.',
      reason: 'Cool color carried around the wrist mirrors the broad, continuous movement of Yang Water.'
    },
    {
      style: 'soft', structure: 'translucent',
      nature: 'You’re drawn to the stories behind familiar things, like the history of a much-loved object.',
      strength: 'You can hear a tentative suggestion in a crowded discussion and bring it back at just the right moment.',
      affection: 'You often remember to ask how something turned out long after everyone else has forgotten.',
      work: 'A chance to think on paper helps you put your most original observations into words.',
      copy: 'Yin Water is the mist that settles on leaves before dawn. You may be especially attentive to pauses and changes in tone, giving an unspoken thought time to surface.',
      reason: 'A soft palette lets light linger along the strand, like mist in the imagery of Yin Water.'
    }
  ];

  // The solar month and local day both use the same animal sign order as the pillars.
  const seasonNotes = [
    'Midwinter brings out a reflective side that enjoys returning to an old question with fresh eyes.',
    'Late winter lends you patience for preparations that no one else will see.',
    'Early spring brings out your willingness to be a beginner again.',
    'The liveliness of mid-spring shows in the pleasure you take in making new acquaintances.',
    'Late spring adds a practical streak, often turning a passing interest into a regular pursuit.',
    'Early summer brings out your sociable side, especially in the company of other enthusiasts.',
    'Midsummer adds a playful streak that comes out when you have an audience.',
    'Late summer lends you an appreciation for skills that take years of practice.',
    'Early autumn lends you a taste for experiments with tools and materials.',
    'Mid-autumn sharpens your sense of what’s worth collecting and what you can let go.',
    'Late autumn brings out a protective streak toward the people and places you know well.',
    'Early winter lends a vivid inner life to even your most ordinary routines.'
  ];
  const relationshipNotes = [
    'A private joke that survives for years can mean as much to you as a grand gesture.',
    'Trust grows for you in the everyday rhythm of doing ordinary things side by side.',
    'You feel close to someone who takes your ambitions seriously and has dreams of their own.',
    'It matters to you that even a hard conversation can be held with tenderness.',
    'You’re drawn to the excitement of imagining a future together in vivid detail.',
    'You tend to open up in private, when a conversation can take its time.',
    'You appreciate a bond with room for separate adventures and stories to swap afterward.',
    'A familiar song or a dish you’ve made together can hold a whole chapter of a relationship for you.',
    'You feel a spark with someone who can turn a minor mishap into a story you both laugh about.',
    'You feel seen when someone notices the effort behind a small gesture.',
    'You value a partner who will stand by you in public and speak frankly in private.',
    'You feel at home with someone who makes it easy to let your guard down and be silly.'
  ];

  // Each quieter element has a specific suggestion for each possible leading element.
  const elementNotes = {
    Wood: {
      strength: 'Wood gives you an eye for potential in a person or project that others might pass over.',
      watch: 'With Wood quiet in your chart, a familiar approach can be hard to give up.',
      practice: {
        Fire: 'Invite a newcomer to show you how they would tackle the same problem.',
        Earth: 'Try changing just one part of a routine you’ve kept for years.',
        Metal: 'Make a second sketch before you start perfecting the first.',
        Water: 'Visit a place you know well with someone who’s seeing it for the first time.'
      }
    },
    Fire: {
      strength: 'Fire lends you a feel for the moment when a group needs a little encouragement.',
      watch: 'When Fire is less prominent, others may miss how excited you are about an idea.',
      practice: {
        Wood: 'Tell a friend what you love about their idea before suggesting where they could take it.',
        Earth: 'When you offer to help, say what makes you glad to be involved.',
        Metal: 'Point out a detail you admire before offering a correction.',
        Water: 'If a conversation stays with you, send a note to say why.'
      }
    },
    Earth: {
      strength: 'Earth gives you patience for the long stretch between a promising start and a finished piece.',
      watch: 'With less Earth in the mix, small commitments can get lost in a busy week.',
      practice: {
        Wood: 'Give an unfinished task a place on the calendar before you take on a new project.',
        Fire: 'Before a lively gathering breaks up, write down anything you volunteered to do.',
        Metal: 'Leave a little space in a detailed plan for the errands that rarely make the list.',
        Water: 'Pair a task you keep putting off with something you already do every morning.'
      }
    },
    Metal: {
      strength: 'Metal brings a knack for separating the heart of a problem from the distractions around it.',
      watch: 'When Metal is quiet, it can be tempting to leave too many options open.',
      practice: {
        Wood: 'Choose one idea to try this week and save the others for later.',
        Fire: 'Let the first rush of excitement pass before you decide which invitation to accept.',
        Earth: 'Decide how much time you can give before you offer a hand.',
        Water: 'Set a date to choose between the possibilities you’ve been turning over.'
      }
    },
    Water: {
      strength: 'Water brings a knack for picking up on a shift in mood while there’s still time to respond.',
      watch: 'With Water quiet in your chart, you may feel pressure to have an answer right away.',
      practice: {
        Wood: 'Let a new idea sit overnight before turning it into a plan.',
        Fire: 'In a lively conversation, leave a beat for the person who’s still gathering their thoughts.',
        Earth: 'When a friend brings you a problem, ask what they’ve tried before you offer a solution.',
        Metal: 'Give a first draft a day to rest before you decide which lines to cut.'
      }
    }
  };

  // Offsets from the Day Master in the generating cycle. Both polarities share a pattern.
  const patterns = [
    { name: 'Independence and peers', work: 'A team of equals suits you, especially when everyone has room to make their own decisions.' },
    { name: 'Expression', work: 'You often discover what you think by making a first version that others can see or hear.' },
    { name: 'Resources and enterprise', work: 'You’re quick to see what a team could make with the time and materials already at hand.' },
    { name: 'Structure and responsibility', work: 'You notice when an important task has no clear owner and help the group decide who will take it on.' },
    { name: 'Learning and support', work: 'For you, part of the pleasure of mastering a skill is finding a way to pass it on.' }
  ];

  function personalityReading({pillars, scores}) {
    const [, month, day] = pillars;
    const portrait = portraits[day.stem];
    // Rank raw weights from high to low, keeping chart order for ties at either end.
    const strongest = elements[scores.indexOf(Math.max(...scores))];
    const weakest = elements[scores.lastIndexOf(Math.min(...scores))];
    const quiet = elementNotes[weakest];
    // The Day Master is the reference for the other stems, including those in its own sign.
    const self = elementOf(day.stem);
    const others = scores.slice();
    others[self] -= stemWeight;
    const dominant = others.indexOf(Math.max(...others));
    const pattern = patterns[(dominant - self + 5) % 5];
    return {
      pattern: pattern.name,
      sections: [
        ['Your Nature', portrait.nature, seasonNotes[month.branch]],
        ['Strengths', elementNotes[strongest].strength, portrait.strength],
        ['Watch For', quiet.watch, quiet.practice[strongest]],
        ['In Relationships', relationshipNotes[day.branch], portrait.affection],
        ['At Work', pattern.work, portrait.work]
      ]
    };
  }

  // Keep the shop's featured order when style scores tie.
  const tags = {
    '01': ['natural warm soft', 'layered contrasting'],
    '02': ['cool luminous pale', 'defined contrasting'],
    '03': ['warm luminous natural', 'layered translucent'],
    'wood-green': ['bold natural cool', 'defined tonal'],
    'wood-spring': ['soft pale natural', 'layered contrasting'],
    'fire-pink': ['warm soft pale', 'tonal translucent'],
    'fire-amber': ['warm bold luminous', 'translucent defined'],
    'fire-red': ['warm bold deep', 'defined tonal'],
    'earth-yellow': ['natural warm luminous', 'tonal defined'],
    'earth-smoky': ['natural deep warm', 'tonal layered'],
    'metal-clear': ['pale luminous cool soft', 'defined translucent'],
    'metal-lavender': ['cool soft pale', 'tonal translucent'],
    'metal-amethyst': ['bold deep cool', 'defined layered'],
    'water-aquamarine': ['cool soft pale', 'translucent tonal'],
    'water-white': ['soft pale luminous', 'tonal layered'],
    'water-black': ['bold deep', 'defined tonal'],
    'water-blue': ['bold deep cool', 'contrasting layered']
  };
  const pieces = [...bracelets, ...seriesBracelets].map(piece => {
    const [styles, structureTags] = tags[piece.id || piece.slug];
    return {
      ...piece, terms: piece.terms || [piece.n], imageClass: piece.imageClass || '',
      styles: styles.split(' '), structureTags: structureTags.split(' ')
    };
  });

  function recommend(supporting, term, portrait) {
    const birth = pieces.find(p => p.terms.includes(term));
    const affinity = p => 2 * p.styles.includes(portrait.style) + p.structureTags.includes(portrait.structure);
    const ranked = pieces.filter(p => p !== birth).sort((a, b) => affinity(b) - affinity(a));
    const main = ranked.filter(p => p.element === supporting)
      .sort((a, b) => Number(!!b.id) - Number(!!a.id)).slice(0, 2);
    const style = ranked.find(p => !main.includes(p));
    return { main, birth, style };
  }

  const form = document.getElementById('birthday-form');
  const results = document.getElementById('quiz-results');
  const field = id => document.getElementById('birth-' + id);
  const month = field('month'), day = field('day'), year = field('year');
  const hour = field('hour'), minute = field('minute');
  const mode = field('mode'), exact = field('exact'), block = field('block'), place = field('city');
  const pad = n => String(n).padStart(2, '0');
  ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'].forEach((name, i) => month.add(new Option(name, i + 1)));
  for (let y = new Date().getFullYear(); y >= 1920; y--) year.add(new Option(y, y));
  for (let h = 1; h <= 12; h++) hour.add(new Option(h, h));
  for (let m = 0; m < 60; m++) minute.add(new Option(pad(m), pad(m)));

  function isFutureDate() {
    if (!month.value || !day.value || !year.value) return false;
    const today = new Date();
    const chosen = Number(year.value) * 10000 + Number(month.value) * 100 + Number(day.value);
    const now = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    return chosen > now;
  }
  const futureMessage = 'That date hasn’t arrived yet. Please choose today or an earlier birthday.';

  function updateDays() {
    // Allow February 29 while the year is undecided. UTC day zero ends the prior month.
    const limit = month.value ? new Date(Date.UTC(Number(year.value) || 2000, Number(month.value), 0)).getUTCDate() : 31;
    if (Number(day.value) > limit) day.value = '';
    while (day.length > limit + 1) day.remove(day.length - 1);
    while (day.length <= limit) day.add(new Option(day.length, day.length));

    const today = new Date();
    const currentYear = Number(year.value) === today.getFullYear();
    for (const option of month.options) {
      option.disabled = currentYear && Number(option.value) > today.getMonth() + 1;
    }
    let future = false;
    if (month.selectedOptions[0]?.disabled) { month.value = ''; future = true; }
    const currentMonth = currentYear && Number(month.value) === today.getMonth() + 1;
    for (const option of day.options) {
      option.disabled = currentMonth && Number(option.value) > today.getDate();
    }
    if (day.selectedOptions[0]?.disabled) { day.value = ''; future = true; }
    return future;
  }
  updateDays();
  function changeDate() {
    const future = updateDays();
    const message = document.getElementById('quiz-hint');
    if (future) message.textContent = futureMessage;
    else if (message.textContent === futureMessage) message.textContent = defaultHint;
  }
  month.addEventListener('change', changeDate);
  day.addEventListener('change', changeDate);
  year.addEventListener('change', changeDate);
  window.addEventListener('pageshow', changeDate);

  const clock = hour => `${hour % 12 || 12}:00 ${hour % 24 < 12 ? 'AM' : 'PM'}`;
  ['Midnight', 'Pre-dawn', 'Early morning', 'Dawn', 'Morning', 'Late morning',
    'Midday', 'Early afternoon', 'Afternoon', 'Late afternoon', 'Evening', 'Late evening']
    .forEach((name, i) => {
      const label = `${clock((i * 2 + 23) % 24)} – ${clock(i * 2 + 1)} (${name})`;
      block.add(new Option(label, i * 120));
    });

  const states = [...new Set(cities.map(city => city.state))].sort();
  for (const state of states) {
    const group = document.createElement('optgroup');
    group.label = state;
    const list = cities.filter(c => c.state === state).sort((a, b) => a.name.localeCompare(b.name, 'en'));
    for (const city of list) group.append(new Option(city.name, city.name));
    place.append(group);
  }

  function selectMode() {
    exact.disabled = exact.hidden = mode.value !== 'exact';
    block.disabled = block.parentElement.hidden = mode.value !== 'approx';
  }
  function birthMinutes() {
    if (mode.value === 'unknown') return null;
    if (mode.value === 'approx') return Number(block.value);
    const hours = Number(hour.value) % 12 + (form.elements.period.value === 'PM' ? 12 : 0);
    return hours * 60 + Number(minute.value);
  }
  selectMode();
  mode.addEventListener('change', selectMode);
  window.addEventListener('pageshow', selectMode);
  const hint = document.getElementById('quiz-hint');
  const defaultHint = hint.textContent;
  function clearReading() {
    results.hidden = true;
    results.replaceChildren();
    hint.textContent = defaultHint;
  }
  form.addEventListener('input', clearReading);

  const symbol = name => `<span lang="zh">${elementCharacters[name]}</span>`;
  const elementLabel = name => `${name} · ${symbol(name)}`;
  const seal = mark => `<svg class="reading-seal" viewBox="0 0 120 120" aria-hidden="true" fill="none"
    stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <use href="#dial"/><use href="#mark-${mark}"/></svg>`;

  function product(p) {
    return `<article class="quiz-piece">
      <a href="${p.url}" class="media"><img loading="lazy" class="${p.imageClass}" src="${p.image}" alt="${p.alt}"></a>
      <div class="quiz-piece-info">
        <span class="mono">${elementLabel(p.element)}</span>
        <h4>${p.name}</h4>
        ${p.id ? `<p class="quiz-price">$${p.price}</p>` : ''}
        <div class="quiz-piece-actions">
          <a href="${p.url}" class="text-link" aria-label="View Piece, ${p.name}">View Piece</a>
          ${p.id ? `<button type="button" class="secondary" data-add-piece="${p.id}">Add to Bag (6.5")</button>` : ''}
        </div>
      </div>
    </article>`;
  }

  function timeNote({wall, corrected, repeated, fallback}, city) {
    const notes = [];
    const known = mode.value !== 'unknown';
    const hhmm = seconds => new Date(seconds * 1000).toISOString().slice(11, 16);
    if (!known) {
      notes.push('Calculated from three pillars (birth time not entered). Noon is used to estimate the solar term.');
    } else if (mode.value === 'approx') {
      notes.push(`Approximate time, using the midpoint of your range (${hhmm(wall)}).`);
    }
    if (known && city) {
      const minutes = Math.round(Math.abs(corrected - wall) / 60);
      const adjustment = minutes
        ? `about ${minutes} min ${corrected > wall ? 'later' : 'earlier'}`
        : 'within a minute of clock time';
      const shift = Math.floor(corrected / daySeconds) - Math.floor(wall / daySeconds);
      const dayNote = shift < 0 ? ' on the previous day' : shift > 0 ? ' on the following day' : '';
      notes.push(`True solar time in ${city.name} is ${hhmm(corrected)}${dayNote} (${adjustment}).`);
    } else if (!city) {
      notes.push('Solar terms use your device’s time zone.');
    }
    if (repeated) notes.push('The clock repeated this hour. We used its first occurrence.');
    if (fallback) notes.push('Historical time zone data was unavailable. We used a fallback offset.');
    return notes.join(' ');
  }

  function supportingNote({season, role, pillars, supporting}) {
    const self = elements[elementOf(pillars[2].stem)];
    const roles = [
      `A second note of ${self} reinforces the element of your Day Master.`,
      `${self} gives rise to ${supporting}, a way for its strong presence to find expression.`,
      `${self} shapes ${supporting}, giving its strong presence a counterpoint.`,
      `${supporting} tempers the strong presence of ${self} in this reading.`,
      `${supporting} nourishes ${self}, bringing support to your Day Master.`
    ];
    return `Your birth month gives ${season} extra weight. ${roles[role]}`;
  }

  const together = 'If you and a partner or family member share an element or solar term, choose complementary pieces from that collection. A shared color in two different shades makes a quiet matching set.';
  const pillarLabels = ['Year', 'Month', 'Day', 'Hour'];

  function personalityCard(chart) {
    const {pattern, sections} = personalityReading(chart);
    return `<section class="reading-personality" aria-labelledby="personality-title">
      <header>
        <h3 id="personality-title">Your Personality</h3>
        <p class="serif"><span class="eyebrow">Dominant pattern</span> ${pattern}</p>
      </header>
      ${sections.map(([title, first, second]) => `
        <div>
          <h4>${title}</h4>
          <p>${first} ${second}</p>
        </div>`).join('')}
    </section>`;
  }

  function showReading(chart, city) {
    const {pillars, percentages, supporting} = chart;
    const term = pad(chart.term);
    const [zh, termName] = calendarTerms[chart.term - 1];
    const stem = pillars[2].stem;
    const master = masterName(stem);
    const portrait = portraits[stem];
    const {main, birth, style} = recommend(supporting, term, portrait);
    const note = timeNote(chart, city);
    const explanation = supportingNote(chart);
    const date = new Date(chart.wall * 1000).toLocaleDateString('en-US', {
      timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric'
    });
    const enteredTime = new Date(chart.wall * 1000).toISOString().slice(11, 16);
    const when = date + (mode.value === 'exact' ? ` · ${enteredTime}` : '') + (city ? ` · ${city.name}` : '');

    results.innerHTML = `
      <header class="reading-header">
        <p class="eyebrow">${when}</p>
        <h2 id="reading-title" tabindex="-1">Your birthday reading</h2>
        <p class="quiz-hint">${note}</p>
        <a href="#birthday-quiz" class="text-link">Edit birth details</a>
      </header>
      <dl class="reading-pillars">${pillarLabels.map((label, i) =>
        `<div><dt class="mono">${label}</dt><dd>${pillars[i] ? pillarName(pillars[i]) : 'Not entered'}</dd></div>`).join('')}
      </dl>
      <div class="reading-spread">
        <section class="reading-master">
          <h3 class="eyebrow">Your Day Master</h3>
          <p class="reading-name serif">${master}</p>
          <p>${portrait.copy}</p>
        </section>
        <section class="reading-balance">
          <h3 class="eyebrow">Five-element balance</h3>
          <ul>${elements.map((name, i) =>
            `<li><span>${name} ${symbol(name)}</span>
              <span class="quiz-track" aria-hidden="true"><span style="width:${percentages[i]}%"></span></span>
              <span class="mono">${percentages[i]}%</span></li>`).join('')}
          </ul>
        </section>
        ${personalityCard(chart)}
        <section class="reading-callout">
          ${seal(supporting)}
          <div><h3 class="eyebrow">Your Supporting Element</h3>
            <p class="serif">${elementLabel(supporting)}</p></div>
          <p>${explanation}</p>
        </section>
        <section class="reading-callout">
          ${seal(term)}
          <div><h3 class="eyebrow">Birth Solar Term</h3>
            <a href="shop.html?term=${term}" class="serif"><span class="mono">${term}</span> <span lang="zh">${zh}</span> ${termName}</a></div>
          <p>${calendarTerms[chart.term - 1][2]}</p>
        </section>
      </div>
      <details class="reading-method">
        <summary>How is my reading calculated?</summary>
        <div class="reading-method-columns">
        <div><h3>Your Chart</h3><p>Each pillar pairs a stem with an animal sign. The stem of your day is your Day Master.
        We count the visible stems and the hidden stems of each sign, giving the month’s sign twice the weight to reflect the season.
        The supporting element is an interpretation of that balance. It considers how strongly your Day Master is supported and which elements are scarce.</p></div>
        <div><h3>Your Personality</h3><p>We read your personality according to traditional five-element symbolism. We start with your Day Master,
        then consider your birth season and the strongest and weakest elements in your chart. Your day’s animal sign shapes the relationship reading.
        To find your dominant pattern, we set aside the Day Master’s own weight and see how the leading element relates to it.
        We rank scores before rounding and keep tied elements in the order shown in the chart.</p></div>
        <div><h3>Solar Terms</h3><p>Solar terms follow the Sun’s position at your birth instant. The year begins at Beginning of Spring and the month changes every other term.
        With a city and birth time, we adjust the day and hour for longitude, the local clock offset and the equation of time.
        Days change at midnight. An approximate or missing time can affect a reading near a boundary.</p></div>
        </div>
      </details>
      <section class="reading-picks">
        <h2>Pieces for You</h2>
        <div class="quiz-tiers">
          <section><h3 class="eyebrow">Main picks · ${supporting}</h3>
            <div class="quiz-pair">${main.map(product).join('')}</div></section>
          <section><h3 class="eyebrow">Your birth solar term piece</h3>${product(birth)}</section>
          <section><h3 class="eyebrow">Style pick · ${master}</h3>${product(style)}
            <p class="quiz-style-note">${portrait.reason}</p></section>
        </div>
        <p class="quiz-together tagline">${together}</p>
      </section>`;

    results.hidden = false;
    document.getElementById('reading-title').focus({ preventScroll: true });
    results.scrollIntoView({ block: 'start' });
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    const date = `${year.value}-${pad(month.value)}-${pad(day.value)}`;
    const city = cities.find(c => c.name === place.value);
    const y = Number(year.value), m = Number(month.value), d = Number(day.value);
    if (isFutureDate() || y > new Date().getFullYear()) {
      clearReading();
      hint.textContent = futureMessage;
      return;
    }
    if (y < 1920 || !m || !d || m > 12 || d > new Date(Date.UTC(y, m, 0)).getUTCDate()) {
      clearReading();
      hint.textContent = 'Please choose a valid birthday between 1920 and today.';
      return;
    }
    try {
      showReading(calculate(date, birthMinutes(), city), city);
    } catch (error) {
      if (!(error instanceof RangeError)) throw error;
      hint.textContent = error.message;
    }
  });

  results.addEventListener('click', event => {
    const button = event.target.closest('[data-add-piece]');
    if (!button) return;
    addToBag(button.dataset.addPiece, 6.5);
  });
})();
