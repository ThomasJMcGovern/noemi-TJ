/**
 * Public story content only. Private letter content is never part of this module.
 * Dates with `precision: 'season' | 'month' | 'label'` must not be rendered as exact dates.
 * All first-person copy is editorial drafting based on TJ's interview.
 *
 * @typedef {{id:string,title:string,body:string[],kind?:'note'|'message'|'music',sourceUrl?:string,requiresReview?:boolean}} Discovery
 * @typedef {{id:string,title:string,subtitle:string,dateLabel:string,date?:string,precision:string,light:string,scene:string,main:string[],discoveries:Discovery[]}} Chapter
 */

/** @type {Chapter[]} */
export const chapters = [
  {
    id: 'two-paths', title: 'Before we knew each other', subtitle: 'Two paths. One beginning.', dateLabel: 'Before January 2026', precision: 'label', light: 'daylight', scene: 'Two snowy lanes, marked Santa Monica and Pasadena, meet at the village entrance.',
    main: [
      'You grew up in Santa Monica. I grew up in Pasadena. We were living our own lives in different parts of LA, with no idea that our paths would one day meet.',
      'We each went through hardships and found AA separately. Working the steps changed our lives. After breakups that November, we had time to grow on our own. Then we found each other when we were open to something new.',
      'We were becoming the people we were meant to be. Now we get to keep growing together.',
    ],
    discoveries: [
      { id: 'new-beginnings', title: 'Our new beginnings', body: ['My sobriety date: January 31, 2023.', 'Your sobriety date: October 31, 2023.', 'I love that recovery and spirituality are things we understand and keep working on together.'] },
    ],
  },
  {
    id: 'noho-diner', title: 'Funny how our paths met', subtitle: 'A card trick. A curb. A song.', dateLabel: 'January 15 & 22, 2026', date: '2026-01-15', precision: 'exact', light: 'daylight', scene: 'The real NoHo Diner, reimagined for Christmas, with the curb directly in front of its entrance.',
    main: [
      'The first time we met, I was showing your friend a card trick at NoHo Diner’s jam night. You asked, “Is that like your thing?” I thought you were judging me.',
      'The next Thursday, you came back. We talked, and I started seeing the sweetheart behind the sass. You asked me to play guitar while you sang “Losing My Religion.”',
      'We sat on the curb right outside the entrance and practiced together. Then I asked, “Do you have my number?” You obviously didn’t. But I got yours.',
    ],
    discoveries: [
      { id: 'card-trick', title: '“Is that like your thing?”', body: ['I was showing your friend a card trick. That first night, I also played guitar so she could sing—you had come with her.', 'I had no idea that one week later, I’d be playing for you.'] },
      { id: 'first-song', title: 'Our first song', body: ['“Losing My Religion,” by R.E.M.', 'You singing. Me on guitar. Sitting on the curb directly in front of the diner’s door.', 'Looking back, that moment means so much to me.'] },
      { id: 'anakin-phone', title: 'Something on your screensaver…', body: ['You had Anakin Skywalker on your phone.', 'Everybody said I looked like him. When I saw your screensaver while we were practicing, I knew I had a chance.'] },
      { id: 'first-texts', title: 'Hey! Noemi. Mimi.', kind: 'message', body: ['January 23, 2026 · 12:57 a.m.', 'Your first messages: “Hey!” “Noemi” “Mimi”.', 'Later that night, I wrote, “Hey! it was great talking to you tonight”.'] },
    ],
  },
  {
    id: 'first-weekend', title: 'We kept finding each other', subtitle: 'A quiet second in a loud room.', dateLabel: 'January 23–24, 2026', date: '2026-01-23', precision: 'exact', light: 'daylight', scene: 'A festive dance hall with three illuminated memory windows.',
    main: [
      'Our plans to meet at Hollywood Late Night fell apart while I was at the other meeting. But the night wasn’t over. You came to Los Globos afterward, and we danced together.',
      'Later, on the ride back, you sat beside me in the back seat. I remember how happy and excited I was to be close to you.',
      'The next night, we met at In-N-Out and went out again. We found ourselves talking alone at the club. It went quiet for a second, and I kissed you. From then, it felt electric.',
    ],
    discoveries: [
      { id: 'plans-changed', title: 'The plans that went sideways', body: ['I invited you to the late meeting and then couldn’t make it. I was so sorry, and I wanted to see you afterward.', 'Free tickets to Los Globos helped us find another plan. I’m glad you came.'] },
      { id: 'back-seat', title: 'You sat next to me', body: ['After dancing at Los Globos and another club, your friend gave me and Mateo a ride back to our car.', 'You got in the back seat so we could sit together. I was so happy you chose that spot.', 'Afterward, I texted that I’d had a really fun time with you and wanted to see you again.'] },
      { id: 'first-kiss', title: 'January 24', body: ['I had been at a friend’s show with Percy, who’s in The Paradox. Later, we met you at In-N-Out and went to the club.', 'When we were talking alone, there was a pause. Then our first kiss.', 'I don’t remember every word afterward. I remember being close to you, and knowing I wanted you to be my girlfriend.'] },
    ],
  },
  {
    id: 'coming-back', title: 'I was coming back to you', subtitle: 'A backpack, a goodbye, a reason to return.', dateLabel: 'Late January 2026', precision: 'month', light: 'afternoon', scene: 'A little Christmas station with luggage and a celebration window.',
    main: [
      'Before my conference trip, I stayed at your house. We went to the store and bought a backpack, and you drove me to the airport. I kissed you goodbye and left my car at your place.',
      'That mattered to you. You knew I wanted to come back and see you. When I returned, we spent the weekend together.',
      'On January 31, you were part of celebrating my three years sober. When I said the people there were special to me, that included you. You already belonged in that part of my life.',
    ],
    discoveries: [
      { id: 'backpack', title: 'A little trip together before the trip', body: ['Buying the backpack. Staying over. The airport ride and the goodbye kiss.', 'You understood what leaving my car meant: I wanted to come back to you.'] },
      { id: 'three-year-chip', title: 'Three years · January 31', body: ['You came up and gave me my sobriety chip. You and my friends helped celebrate with a cake and sang happy birthday at the meeting.', 'I said all of those people were very special to me. You were included, even then.'] },
    ],
  },
  {
    id: 'february', title: 'Saying it. Showing it.', subtitle: 'The best part was more time with you.', dateLabel: 'February 14 & 21, 2026', date: '2026-02-14', precision: 'exact', light: 'afternoon', scene: 'A cinema and birthday bakery share a snowy courtyard.',
    main: [
      'On Valentine’s Day, I bought us movie tickets. Afterward, we were going to dance with our friends. But we both wanted more time alone together, so we went home instead.',
      'That was where I said I loved you and told you that you were my girlfriend.',
      'A week later, for my birthday, we went to the comedy event and then karaoke. You made sure doing something special for my birthday mattered. Sitting next to you, I felt cared for. You were my girl.',
    ],
    discoveries: [
      { id: 'valentine-ticket', title: 'Our Valentine’s movie', body: ['A movie, plans to go dancing, and the decision to go home together instead.', 'We both wanted the evening to keep being just ours.'] },
      { id: 'birthday-cake', title: 'You made sure I was celebrated', body: ['February 21. The young-people’s AA comedy event, then karaoke afterward.', 'You advocated for me getting a cake and doing something special. I remember feeling very cared for.'] },
    ],
  },
  {
    id: 'soundtrack', title: 'The soundtrack to us', subtitle: 'You were there for all of it.', dateLabel: 'Spring 2026', precision: 'season', light: 'afternoon', scene: 'A record shop with a concert memory behind its window.',
    main: [
      'I played so much Kanye while I was looking forward to the album and our SoFi concert. You let me enjoy the buildup and shared it with me.',
      'I remember “Bound 2” playing and looking into your eyes. You were my one good girl.',
      'The night wasn’t everything I’d hoped for. I had been working so hard, and I got emotional. You stayed there for me and understood. That mattered as much as the moment I’d been waiting for.',
    ],
    discoveries: [
      { id: 'bound-two', title: 'My one good girl', body: ['“Bound 2.” SoFi Stadium. Looking into your eyes.', 'That’s the moment I want to keep.'] },
      { id: 'aux-privileges', title: 'My aux privileges', body: ['Thank you for putting up with my aux privileges.', 'A month of anticipation, a lot of Kanye, and you right there with me.'] },
      { id: 'christmas-music-joke', title: 'A Christmas music joke', kind: 'music', sourceUrl: 'https://youtu.be/5HesqyGbu3M', requiresReview: true, body: ['Reserved for the exact Christmas parody version we discussed. Playback stays disabled until the recording and embedding are checked.'] },
    ],
  },
  {
    id: 'her-birthday', title: 'Your kind of adventure', subtitle: 'I loved seeing you happy.', dateLabel: 'Your birthday · May 2026', precision: 'month', light: 'golden-hour', scene: 'A beach bonfire and festival lights inside a large snow globe.',
    main: [
      'We spent your birthday at the beach with a bonfire, and it was such a good day together.',
      'Later, we went out to that intense EDM event. I was tired, I had a headache, and the music wasn’t really my thing. But you were having fun, and I was happy to be with you.',
      'I love our little adventures. Even when we don’t love the same music, I love sharing the things that make you happy.',
    ],
    discoveries: [
      { id: 'bonfire', title: 'The beach before the lights', body: ['A birthday bonfire and a really fun day together.', 'One of those days I’m glad I got to spend beside you.'] },
      { id: 'edm', title: 'And then we went dancing', body: ['I remember the performer in a construction vest and how intense the music was.', 'I was so tired by then. Seeing you have fun was the part I loved.'] },
    ],
  },
  {
    id: 'places', title: 'More places felt like home', subtitle: 'Getting to know your world.', dateLabel: 'Spring & summer 2026', precision: 'season', light: 'golden-hour', scene: 'A travel shop full of postcards and an illuminated California map.',
    main: [
      'Going to your family’s house in Santa Cruz and meeting them was a big milestone for me. We also watched “Obsession” together, and we loved it.',
      'On the family trip near Morro Bay, staying together in the Airbnb gave me more time to get to know them.',
      'Our adventures took us to Tijuana and Palm Springs, too. I loved spending that time with you and becoming part of more of your life.',
    ],
    discoveries: [
      { id: 'santa-cruz', title: 'Santa Cruz', body: ['Your family’s house. Meeting the people who matter to you.', 'It was a big step in our story—and I loved that we got to share it.'] },
      { id: 'morro-bay', title: 'Near Morro Bay', body: ['A family trip and an Airbnb together.', 'I got closer with your family, and that felt important to me.'] },
      { id: 'tijuana', title: 'Tijuana · June', body: ['Our trip to Tijuana.', 'Another adventure I’m happy we got to share.'] },
      { id: 'palm-springs', title: 'Palm Springs', body: ['We helped Grizzly move to Palm Springs.', 'Helping a friend became a trip together, and we had a really fun time.'] },
    ],
  },
  {
    id: 'team', title: 'Learning to be a team', subtitle: 'Something we build together.', dateLabel: 'Summer & onward', precision: 'season', light: 'golden-hour', scene: 'A makers’ workshop with shirts, stickers, sketches, and a microphone.',
    main: [
      'You took on merch. I took on graphics. We made a shirt and stickers together, and we sold so much at the pier event.',
      'It wasn’t always easy. When things went wrong afterward, you felt your hard work wasn’t recognized. I was upset and protective. We got through it together and learned more about working as a team.',
      'That partnership continues with Messy Girl Aesthetic: your podcast, the website I made, and the merch we’re creating. I’m excited about what we can build together.',
    ],
    discoveries: [
      { id: 'design-book', title: 'Our first designs', body: ['A shirt. Stickers. Your merch commitment and my graphics commitment.', 'We made something together and got to see people want it.'] },
      { id: 'working-together', title: 'Learning together, too', body: ['When the event became difficult, we both had feelings about how the work was being treated.', 'Working through that brought us closer and taught us more about being a team.'] },
      { id: 'podcast', title: 'Messy Girl Aesthetic', body: ['You started your podcast. I created the website. Now we’re working on merch and doing what we can to make it successful.', 'You’re my partner in crime, and I love having something we can build together.'] },
    ],
  },
  {
    id: 'ordinary-love', title: 'The ordinary things', subtitle: 'The little ways you love me.', dateLabel: 'All the days in between', precision: 'label', light: 'dusk', scene: 'A warm home window, two places on the couch, food, a blanket, and a Red Bull.',
    main: [
      'I love sleeping in with you on weekends, watching Star Wars, and finding little adventures. I love when you make me food or bring me a Red Bull.',
      'After your car accident, I drove you around for about a month. Taking you to work and picking you up gave us so much time together. I liked getting to be there for you.',
      'And I love that I can tell you anything. You get my humor and understand parts of my life I haven’t always felt able to share. With you, I feel loved as I am.',
    ],
    discoveries: [
      { id: 'red-bull', title: 'A little thing I notice', body: ['You bringing me Red Bull. You making me food.', 'Those little ways you take care of me mean a lot.'] },
      { id: 'weekends', title: 'No hurry to get up', body: ['Sleeping in together on weekends.', 'Watching Star Wars and enjoying being close to you.'] },
      { id: 'rides', title: 'More time beside you', body: ['When you were without your car, I got to drive you to work and pick you up.', 'I was glad I could help—and I liked spending all that extra time with you.'] },
      { id: 'who-you-are', title: 'What I see in you', body: ['I see how much you help people at work and in AA. I admire your spirituality and how seriously you take your program.', 'At first, I mistook your sass for distance. Getting to know your affectionate, caring side made me feel special.', 'You’re my Bonnie. I feel like I can tell you things I’ve never told anyone, and you’ll still love me.'] },
    ],
  },
  {
    id: 'halloween', title: 'Our kind of Halloween', subtitle: 'Anakin, Padmé, and three years.', dateLabel: 'October 2026', precision: 'month', light: 'blue-hour', scene: 'A costume display, pumpkins beneath snowy garlands, and a blue evening sky.',
    main: [
      'At Halloween Horror Nights, we got scared together—and you needed a different pair of shoes. Caroline and I walked you back to the car to change them.',
      'On October 31, we went to Escape Halloween and celebrated your three years sober. I’m glad I got to share that milestone with you.',
      'And we dressed as Anakin and Padmé. From seeing Anakin on your screensaver outside the diner to getting to make that memory together: what a year.',
    ],
    discoveries: [
      { id: 'shoe-rescue', title: 'A very important shoe change', body: ['Halloween Horror Nights, getting scared together, and a trip back to the car with Caroline for better shoes.', 'Still a fun night with you.'] },
      { id: 'her-three-years', title: 'Three years · October 31', body: ['Your three-year sober birthday, celebrated at Escape Halloween.', 'I admire the work you put into your life and the way you show up for other people.'] },
      { id: 'costumes', title: 'From a screensaver to us', body: ['You as Padmé. Me as Anakin.', 'I loved getting to share that Halloween with you.'] },
    ],
  },
  {
    id: 'droids', title: 'Two little droids', subtitle: 'A little piece of us, wherever we go.', dateLabel: 'Black Friday · November 2026', precision: 'month', light: 'night', scene: 'An ornament shop with two little droid keepsakes near the workshop.',
    main: [
      'When we went Black Friday shopping, we bought R2-D2 and C-3PO keychains and swapped them.',
      'I love that we have those little reminders of each other. Something small to carry around, with a whole story behind it.',
      'From the Anakin screensaver to Star Wars nights, our costumes, and these two little droids—there are so many things that have become ours.',
    ],
    discoveries: [
      { id: 'paired-keepsakes', title: 'One for you, one for me', body: ['Two keychains, exchanged between us.', 'A small thing that makes me think of you.'] },
    ],
  },
  {
    id: 'our-christmases', title: 'You’re my person', subtitle: 'And our road keeps going.', dateLabel: 'Christmas 2026', precision: 'label', light: 'night', scene: 'Santa’s workshop, one gift addressed to Noemi, and a road continuing beyond the window.',
    main: [
      'Noemi, we grew up in different parts of LA, each living our own life and facing our own hardships. We found AA separately, worked the steps, and started becoming the people we were meant to be. Then we found each other.',
      'You’re my person. I can tell you anything, laugh with you, and feel loved as I am. Thank you for your affection, your kindness, and all the little ways you take care of me.',
      'I hope walking through our story helped you feel how much you mean to me. I’m so glad our paths became a journey we get to share.',
      'I love you, and I’m looking forward to so many more Christmases with you.',
      'Love, TJ',
    ],
    discoveries: [],
  },
];

export const chapterById = new Map(chapters.map(chapter => [chapter.id, chapter]));
/** @param {Chapter} chapter @returns {Discovery[]} */
export function publicDiscoveries(chapter) { return chapter.discoveries.filter(discovery => !discovery.requiresReview); }
export const sceneArtwork = {
  'noho-diner': { src: '/art/noho-christmas-day.png', width: 1536, height: 1024, status: 'interactive', focalPoint: { x: .38, y: .58 } },
  'afternoon': { src: '/art/afternoon.png', width: 1536, height: 1024, status: 'interactive' },
  'twilight': { src: '/art/twilight.png', width: 1536, height: 1024, status: 'interactive' },
  'workshop': { src: '/art/workshop-night.png', width: 1536, height: 1024, status: 'interactive' },
};
