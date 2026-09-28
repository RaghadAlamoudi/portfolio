/**
 * `quote` is an array of paragraphs, rendered as separate <p> tags. Every
 * paragraph is copied word for word from the source text - do not edit,
 * shorten, or "fix" wording here. The only characters intentionally dropped
 * are the wrapping quotation marks each testimonial arrived with, since the
 * card already renders its own quote-mark icon and repeating it as text
 * would double up.
 *
 * `roleLines` renders top to bottom under the name. Add `small: true` to a
 * line for a smaller, more muted treatment (used for Ahmed's second line).
 *
 * `expandable: true` clamps the quote to ~6 lines behind a Read more toggle.
 * Leave it false for a short quote that should just show in full.
 *
 * `linkedin` renders a "Read on LinkedIn" link when set. Leave it null to
 * omit the link entirely.
 */
export const RECOMMENDATIONS = [
  {
    id: 'anas-alamoudi',
    name: 'Anas Alamoudi',
    roleLines: [{ text: 'Engineering Leader, former manager at Resal' }],
    quote: [
      'I had the pleasure of managing Raghad, and she is one of those professionals you quickly learn you can rely on.',
      "What stood out most to me was her discipline, sense of ownership, and genuine commitment to doing great work. She approaches her responsibilities with care, follows through on what she commits to, and consistently keeps the bigger picture in mind. She is not only focused on completing tasks, but on understanding how her work contributes to the team and the company's overall goals.",
      'Raghad is also a thoughtful and dependable team player. She communicates clearly, collaborates well with others, and brings a positive, solutions-oriented attitude to the workplace. Her attention to detail is excellent, but equally important is her willingness to learn, take feedback, and continuously improve.',
      'She combines professionalism with strong personal motivation, and I always appreciated the consistency and maturity she brought to the team.',
      'I would gladly recommend Raghad to any organization looking for someone who is dependable, driven, collaborative, and genuinely invested in making a meaningful contribution. She would be a valuable addition to any team.',
    ],
    expandable: true,
    // TODO: paste the real profile URL here to activate the "Read on LinkedIn" link.
    linkedin: '#',
  },
  {
    id: 'ahmed-alzahri',
    name: 'Ahmed Alzahri',
    roleLines: [
      { text: 'Chief Human Resources Officer, Saudi Ground Services' },
      { text: 'Wrote this as Training Academy Director', small: true },
    ],
    quote: [
      'Her accurate approach to documentation, record-keeping, and compliance was impressive. ... She always met or exceeded targets and deadlines.',
    ],
    expandable: false,
    linkedin: null,
  },
];
