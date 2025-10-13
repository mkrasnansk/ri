const AppData = {
  settings: {
    siteName: "RIDOMY",
    siteDescription: "",
    mailchimp: {
      url: "",
      key: "",
    },
    perPage: 6,
  },
  header: {
    logo: {
      image: "/img/logo/simpleorgsvg.svg",
      alt: "Logo",
    },
    menu: [
      {
        label: "Domov",
        link: "/",
        children: 0,
      },
      {
        label: "Katalóg",
        link: "/catalog",
        children: [
          {
            label: (
              <div>
                {" "}
                Zoznam <span className=" font-bold text-[14px]">DREVO</span>
                <span className="lowercase">domov</span>
              </div>
            ),
            link: "/catalog",
          },
          {
            label: "Rozšírenia výstavby",
            link: "/catalog/accessories",
          },
          // {
          //   label: "Služby",
          //   link: "/catalog/services",
          // },
        ],
      },
      {
        label: "Projekty",
        link: "/projects",
        children: [
          {
            label: "Galeria projektov",
            link: "/projects",
          },
          {
            label: "Kalkulačka",
            link: "/calculator",
          },
        ],
      },
      {
        label: "Novinky",
        link: "/news",
        children: [
          {
            label: "Novinky",
            link: "/news",
          },
          {
            label: "Blog",
            link: "/blog",
          },
        ],
      },
      {
        label: "Kontakt",
        link: "/contact",
        children: 0,
      },
      {
        label: "Ostatné",
        link: "/others",
        children: [
          {
            label: "O nás",
            link: "/about",
          },
          {
            label: "Vyhľadávanie",
            link: "/search",
          },
          {
            label: "Tím",
            link: "/team",
          },
          // {
          //   label: "Služby",
          //   link: "/catalog/services",
          // },
          {
            label: "Často kladené otázky",
            link: "/faq",
          },
        ],
      },
    ],
  },
  footer: {
    logo: {
      image: "/img/logo/light2svg.svg",
      alt: "Logo",
    },
    copy: "© 2025 MODERNYDOM.COM. Všetky práva vyhradené.",
    menu: [
      {
        label: "O nás",
        link: "/about",
      },
      {
        label: "Služby",
        link: "/catalog/services",
      },
      {
        label: "Projekty",
        link: "/projects",
      },
      {
        label: "Blog",
        link: "/blog",
      },
      {
        label: "Kontakt",
        link: "/contact",
      },
      {
        label: "Podmienky",
        link: "/terms",
      },
    ],
  },
  social: [
    {
      link: "https://www.facebook.com/zivot.v.drevoDOME",
      title: "Facebook",
    },
    // {
    //   link: "https://twitter.com",
    //   title: "Twitter",
    // },
    {
      link: "https://www.instagram.com/zivot_v_dome/",
      title: "Instagram",
    },
    {
      link: "https://www.youtube.com/@modernyDOM",
      title: "Youtube",
    },
  ],
  projects: {
    categories: [
      {
        name: "DREVOdomy",
        slug: "homes",
      },
      {
        name: "Stavba",
        slug: "build",
      },
      {
        name: "Interier",
        slug: "interior",
      },
      {
        name: "Ostatné",
        slug: "others",
      },
    ],
  },
  team: {
    categories: [
      {
        name: "Konatelia",
        slug: "konatelia",
      },
      {
        name: "Projektanti",
        slug: "projektanti",
      },
      {
        name: "špecialisti",
        slug: "specialist",
      },
      {
        name: "Podpora",
        slug: "podpora",
      },
      {
        name: "Marketing",
        slug: "marketing",
      },
    ],
  },
};
export default AppData;
