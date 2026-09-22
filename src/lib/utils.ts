import { createCn } from "cn/config";

// Keep in sync with the --text-* sizes in global.css, otherwise cn treats them as colors.
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "meta",
            "eyebrow",
            "small",
            "caption",
            "body",
            "lead",
            "skill",
            "skill-lg",
            "h4",
            "h3",
            "h2",
            "h1",
          ],
        },
      ],
    },
  },
});
