// Single source of truth for the survey on the page. apps-script/Code.gs mirrors the option values and
// skip rules; tests/survey.test.mjs fails if the two ever drift apart.

export const QUESTIONS = [
  { id: 'location', type: 'radio', label: 'Where are you currently based?',
    options: [['dublin', 'Dublin'], ['meath', 'Meath'], ['ireland_other', 'Elsewhere in Ireland'], ['outside_ireland', 'Outside Ireland']] },
  { id: 'interest', type: 'radio', label: 'Would you be interested in an all-in-one international dance festival in County Meath?',
    options: [['yes_definitely', 'Definitely yes'], ['yes_probably', 'Probably yes'], ['unsure', 'Not sure yet'], ['no_probably', 'Probably not'], ['no_definitely', 'Definitely not']] },
  { id: 'stay', type: 'radio', label: 'Would you stay at the festival hotel for the full three nights?',
    options: [['all_nights', 'Yes, I would stay for all three nights.'], ['some_nights', 'I would stay for one or two nights.'], ['travel_home', 'I would attend but travel home each night.'], ['stay_nearby', 'I would stay somewhere else nearby.'], ['unsure', 'I’m not sure yet.'], ['not_attend', 'I would not attend.']] },
  { id: 'room', type: 'radio', label: 'Which room option would you realistically choose?',
    hint: 'Prices are per person for three nights, with breakfast included. Festival pass additional.',
    options: [['private', 'Private room', '≈ €435'], ['share_2', 'Sharing with one other person', '≈ €240'], ['share_3', 'Sharing with two other people', '≈ €175'], ['share_4', 'Sharing with three other people', '≈ €140'], ['not_stay', 'I would not stay at the hotel.'], ['unsure', 'I’m not sure yet.']] },
  { id: 'sharing', type: 'radio', label: 'Would you be comfortable sharing a room with other festival attendees?',
    options: [['friends', 'Yes, with friends or my partner.'], ['anyone', 'Yes, even with other festival attendees.'], ['maybe', 'Maybe, depending on the arrangements.'], ['own_room', 'No, I would prefer my own room.'], ['not_overnight', 'I would not stay overnight.']] },
  { id: 'afford', type: 'radio', label: 'Considering the accommodation prices shown, would you be willing to pay for the full festival stay?',
    options: [['reasonable', 'Yes, the prices are reasonable.'], ['only_sharing', 'Yes, but only if I can share a room.'], ['depends_lineup', 'Maybe, depending on the festival lineup.'], ['too_expensive', 'No, accommodation is too expensive.'], ['no_overnight', 'I would attend without staying overnight.']] },
  { id: 'important', type: 'multi', max: 3, label: 'What matters most to you at an international dance festival?',
    hint: 'Choose up to three.',
    options: [['social_dancing', 'Excellent social dancing'], ['intl_dancers', 'Dancing with experienced international social dancers'], ['dance_artists', 'Dancing with instructors/artists at the parties'], ['instructors', 'Learning from high-quality instructors'], ['workshops', 'Workshops and bootcamps'], ['shows', 'Professional performances and shows'], ['djs', 'International DJs and music'], ['connections', 'Meeting people and making new connections'], ['hotel_atmosphere', 'A great all-in-one hotel atmosphere'], ['price', 'Affordable prices']] },
  { id: 'priority', type: 'radio', label: 'If you could choose only ONE thing that would make this festival worth attending, what would it be?',
    options: [['social_quality', 'Quality of social dancing'], ['intl_dancers', 'International guest/social dancers'], ['famous_artists', 'Famous instructors and artists'], ['workshops', 'Quality of workshops'], ['music', 'Music and DJs'], ['shows', 'Shows and entertainment'], ['hotel', 'The overall hotel experience'], ['price', 'Affordable price']] },
  { id: 'pass_budget', type: 'radio', label: 'How much would you realistically pay for a full festival pass, excluding accommodation?',
    hint: 'These are research brackets, not actual ticket prices.',
    options: [['70_99', '€70–€99'], ['100_129', '€100–€129'], ['130_159', '€130–€159'], ['160_199', '€160–€199'], ['no_pass', 'I would not buy a full festival pass']] },
  { id: 'total_budget', type: 'radio', label: 'What is the maximum you would realistically spend for the entire weekend, including your festival pass and accommodation?',
    hint: 'Travel, lunch and dinner are not included.',
    options: [['200_249', '€200–€249'], ['250_299', '€250–€299'], ['300_349', '€300–€349'], ['350_399', '€350–€399'], ['400_449', '€400–€449'], ['450_499', '€450–€499'], ['500_plus', '€500 or more'], ['no_accom', 'I would not purchase accommodation']] },
  { id: 'travel', type: 'radio', label: 'If you did not stay at the hotel, how would you prefer to travel to the festival?',
    options: [['drive', 'Drive myself'], ['friends', 'Travel with friends'], ['shuttle', 'Use an organised shuttle from Dublin'], ['public', 'Use public transport'], ['hotel', 'I would stay at the hotel'], ['not_attend', 'I would not attend'], ['unsure', 'Not sure']] },
  { id: 'timing', type: 'radio', label: 'Would February 2028 be a suitable time for you to attend?',
    options: [['yes', 'Yes'], ['probably', 'Probably'], ['unsure', 'Not sure'], ['probably_not', 'Probably not'], ['no', 'No']] },
  { id: 'booking', type: 'radio', label: 'If this festival went ahead with the experience described and prices within your budget, how likely would you be to book?',
    options: [['very_likely', 'Very likely — I would seriously consider booking.'], ['somewhat', 'Somewhat likely — I would need more details.'], ['undecided', 'Undecided'], ['unlikely', 'Unlikely'], ['no', 'Definitely would not book']] },
  { id: 'concern', type: 'radio', label: 'What would be the biggest reason you might decide not to attend?',
    options: [['cost', 'Overall cost'], ['accom_cost', 'Accommodation cost'], ['travel', 'Travelling to Meath'], ['dates', 'Festival dates'], ['guest_quality', 'Quality of the guest dancers'], ['instructor_quality', 'Quality of instructors'], ['no_overnight', 'Not wanting to stay overnight'], ['other', 'Other']] },
  { id: 'guests', type: 'urls', optional: true, label: 'Which international guest dancers would you love to see at our festival?',
    hint: 'Suggest up to three dancers by sharing their Instagram profile links.',
    fields: [['guest1', 'Guest dancer 1 — Instagram URL'], ['guest2', 'Guest dancer 2 — Instagram URL'], ['guest3', 'Guest dancer 3 — Instagram URL']] },
  { id: 'feedback', type: 'text', optional: true, max: 400, label: 'What else would you like to see at this festival? (optional)' },
];

// Skip rules. Returns false when a question does not apply to this respondent's earlier answers.
// A dependent question stays hidden until the answer it depends on exists.
export function applies(id, a) {
  const stay = a.stay;
  const mayStay = stay === 'all_nights' || stay === 'some_nights' || stay === 'unsure';
  switch (id) {
    case 'room': return mayStay;
    case 'sharing':
    case 'afford': return mayStay && !!a.room && a.room !== 'not_stay';
    case 'travel': return stay === 'travel_home' || stay === 'stay_nearby' || stay === 'unsure';
    case 'pass_budget':
    case 'total_budget': return stay !== 'not_attend';
    default: return true;
  }
}

// Instagram profile links. Returns the cleaned link (https://www.instagram.com/<handle>/) or null if it is not a profile URL.
// Accepts instagram.com/<handle> with or without https://, www., a trailing slash or a ?query. apps-script/Code.gs mirrors this
// and tests/survey.test.mjs checks the two agree.
const IG_RESERVED = ['p', 'reel', 'reels', 'explore', 'stories', 'accounts', 'tv', 'direct', 'about', 'legal', 'privacy', 'developer', 'web', 'directory'];
export function normaliseInstagram(value) {
  if (typeof value !== 'string') return null;
  const m = /^(?:https?:\/\/)?(?:www\.)?instagram\.com\/([A-Za-z0-9._]{1,30})\/?(?:[?#]\S*)?$/i.exec(value.trim());
  if (!m) return null;
  const handle = m[1].toLowerCase();
  if (IG_RESERVED.includes(handle) || /^\.|\.\.|\.$/.test(handle)) return null;
  return 'https://www.instagram.com/' + handle + '/';
}
