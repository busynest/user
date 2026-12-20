import { css } from 'lit';
/** Required - same card as the unverified notice in settings. */
export const noticeStyle = css `

  .notice {
    margin:               4px 0 8px;
    padding:              14px 0 16px;
    color:                var(--pwa_label_text_color, #1c2430);
    background:           var(--pwa_nav_on_background, #f2f2f2);
    border:               1px solid var(--pwa_border_color, #8d8870);
    border-radius:        var(--pwa_radius, 6px);
  }

  .notice p {
    margin:               0;
    font-size:            0.95rem;
    line-height:          1.45;
  }

`;
//# sourceMappingURL=notice.js.map