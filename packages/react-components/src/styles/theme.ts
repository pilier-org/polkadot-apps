// Copyright 2017-2026 @polkadot/react-components authors & contributors
// SPDX-License-Identifier: Apache-2.0

/* brand accent, soft yellow-green — the main colour of the application */
export const colorBrand = '#C3D680';

/* buttons, bright lime with dark green text */
export const colorBtnBg = '#C6F24E';

export const colorBtnTextDark = '#0F3D2E';

/* default buttons, dark gray */
export const colorBtnDefault = '#767778';

export const colorBtnShadow = '#98999a';

/* highlighted buttons */
export const colorBtnHighlight = colorBtnBg;

/* primary buttons */
export const colorBtnPrimary = colorBtnBg;

/* button text color */
export const colorBtnText = colorBtnTextDark;

/* links, darkened brand green so it stays readable on light backgrounds */
export const colorLink = '#5A7A22';

/* links on the dark theme, where the brand accent itself reads best */
export const colorLinkDark = colorBrand;

function linkStyles (color: string): string {
  return `
    a:not(.ui--Tab) {
      color: ${color};

      &:hover,
      a:visited {
        color: ${color};
      }
    }

    .ui--Button {
      &.isIcon:not(.isDisabled):not(.withoutLink):not(:hover) {
        .ui--Icon {
          color: ${color};
        }
      }
    }
  `;
}

export default `
  .theme--light {
    ${linkStyles(colorLink)}
  }

  .theme--dark {
    ${linkStyles(colorLinkDark)}
  }

  .theme--dark,
  .theme--light {
    .ui.modal > .header:not(.ui) {
      border-bottom-color: ${colorBtnDefault};
    }

    .ui.negative.button,
    .ui.buttons .negative.button {
      background: #666 !important;
    }
  }
`;
