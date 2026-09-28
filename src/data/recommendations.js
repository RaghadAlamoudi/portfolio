/**
 * `quote` is an array rendered top to bottom. Each entry is either:
 *   - a plain string, rendered as a <p>, or
 *   - { type: 'list', items: [{ label, text }] }, rendered as a list with
 *     each `label` in semi-bold followed by `text` (used for Ahmed's five
 *     labelled qualities).
 * Every word is copied from the source text - do not edit, shorten, or "fix"
 * wording here. The only characters intentionally dropped are the wrapping
 * quotation marks each testimonial arrived with, since the card already
 * renders its own quote-mark icon and repeating it as text would double up.
 *
 * `roleLines` renders top to bottom under the name. Add `small: true` to a
 * line for a smaller, more muted treatment (used for Ahmed's second line).
 *
 * `expandable: true` clamps the quote to ~6 lines behind a Read more toggle.
 * Leave it false for a short quote that should just show in full.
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
  },
  {
    id: 'ahmed-alzahri',
    name: 'Ahmed Alzahri',
    roleLines: [
      { text: 'Chief Human Resources Officer, Saudi Ground Services' },
      { text: 'Wrote this as Training Academy Director', small: true },
    ],
    // The full letter, minus one sentence giving the dates - the "..." at the
    // start of the second paragraph marks exactly where that sentence was.
    quote: [
      'This letter is to highly recommend Ms. Raghad Alamoudi for any role that requires exceptional dedication, professionalism, and outstanding communication skills.',
      '... During her time with the academy, Ms. Raghad consistently demonstrated the following qualities:',
      {
        type: 'list',
        items: [
          {
            label: 'Exceptional Customer Service:',
            text: 'She went above and beyond in handling given tasks efficiently. Her ability to listen, empathize, and find effective solutions was commendable.',
          },
          {
            label: 'Strong Work Ethic:',
            text: 'Ms. Raghad was always punctual, dependable, and willing to take on additional responsibilities. She always met or exceeded targets and deadlines.',
          },
          {
            label: 'Effective Collaboration:',
            text: 'She collaborated seamlessly with colleagues, sharing insights and best practices, and was a positive influence on team morale and productivity.',
          },
          {
            label: 'Adaptability:',
            text: 'In a dynamic industry, Ms. Raghad quickly adapted to changes, learned new tools, and embraced challenges with enthusiasm.',
          },
          {
            label: 'Diligence:',
            text: 'Her accurate approach to documentation, record-keeping, and compliance was impressive.',
          },
        ],
      },
      'We believe that Ms. Raghad Alamoudi will excel in any role that values integrity, dedication, and a customer-centric mindset. She has our highest recommendation.',
    ],
    expandable: true,
  },
];
