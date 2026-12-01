import { MEDIA, renderBlock } from '../../src/milo.js';
import cssprops from 'virtual:cssprops/c2/figure-c2';
import variants from 'virtual:variants/c2/figure-c2';
import { attr, section } from './authored.js';

const description = `
Images or videos in a row, each with an optional caption. It's authored as one row with one cell for each figure.

- Each cell becomes a figure: its image, video or embedded link, then a caption from its italic paragraph
- A link in a paragraph of its own below an image wraps the image
- YouTube and Vimeo links embed as videos
- Below 768px the figures stack. From 768px they sit in a row of equal widths, and the images fill their figure's width.
- \`full-height\` removes the limit on the height of the media
`;

const image = (src, alt = '') => `<picture><img src="${attr(src)}" width="960" height="720" alt="${attr(alt)}"></picture>`;
const IMAGES = ['e-signatures-1', 'e-signatures-2'].map((name) => `${MEDIA}/hover-list/${name}.webp`);

const authored = ({ variants: classes = [], figures = 1, caption, link }) => {
  const cells = IMAGES.slice(0, figures).map((src, i) => `
    <div>
      <p>${image(src)}</p>
      ${i === 0 && link ? `<p><a href="${attr(link)}">${attr(link)}</a></p>` : ''}
      ${caption ? `<p><em>${attr(caption)}</em></p>` : ''}
    </div>`).join('');
  return `<div class="figure-c2 ${classes.join(' ')}"><div>${cells}</div></div>`;
};

const figureStory = (args) => ({
  args,
  render: (a) => renderBlock(section(authored(a)), { foundation: 'c2' }),
  parameters: { docs: { source: { language: 'html', transform: (code, { args: a }) => authored(a) } } },
});

export default {
  title: 'Blocks/Figure',
  parameters: { cssprops, docs: { description: { component: description } } },
  argTypes: {
    variants,
    figures: { control: { type: 'number', min: 1, max: 2 }, description: 'Number of figures' },
    caption: { control: 'text', description: 'Caption under each figure. Leave empty for none.' },
    link: { control: 'text', description: 'Link that wraps the first image. Leave empty for none.' },
  },
};

export const Default = figureStory({ variants: [], figures: 1, caption: 'A caption under the image' });

export const TwoFigures = figureStory({ variants: [], figures: 2, caption: 'A caption under each image' });

export const LinkedImage = figureStory({ variants: [], figures: 1, link: 'https://www.adobe.com/' });

export const FullHeight = figureStory({ variants: ['full-height'], figures: 1 });
