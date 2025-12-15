import { govukEleventyPlugin } from '@x-govuk/govuk-eleventy-plugin';

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(govukEleventyPlugin, {
    stylesheets: ['/assets/styles.css'],
    icons: {
      touch: false,
      shortcut: false,
      mask: false
    },
    header: {
      logotype: {
        text: 'Nicolò Bonato - '
      },
      productName: 'Personal website',
    },
    titleSuffix: 'nbonato.com',
    footer: {
      contentLicence: {
        html: ' '
      },
      logo: false,
      copyright: {
        text: '© 2025'
      },
    }

  });

  return {
    dataTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk',
    markdownTemplateEngine: 'njk',
    dir: {
      input: 'docs',
    }
  };
}
