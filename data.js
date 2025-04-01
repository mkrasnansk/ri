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
      image: "/img/logo/swglogo-light-color.svg",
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
        link: "/katalog",
        children: [
          {
            label: "Zoznam domov",
            link: "/katalog",
          },
          {
            label: "Zoznam doplnkov",
            link: "/katalog/accessories",
          },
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
            link: "/projects/calculator",
          },
        ],
      },
      {
        label: "Novinky",
        link: "/novinky",
        children: [
          {
            label: "Novinky",
            link: "/novinky",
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
            label: "Tím",
            link: "/team",
          },
          {
            label: "Čoskoro",
            link: "/coming-soon",
          },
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
      image: "/img/logo/swglogo-light.svg",
      alt: "Logo",
    },
    copy: "© 2025 RIDOMY. Všetky práva vyhradené.",
    menu: [
      {
        label: "O nás",
        link: "/about",
      },
      {
        label: "Služby",
        link: "/services",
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
    ],
  },
  social: [
    {
      link: "https://facebook.com",
      title: "Facebook",
    },
    // {
    //   link: "https://twitter.com",
    //   title: "Twitter",
    // },
    {
      link: "https://instagram.com",
      title: "Instagram",
    },
    {
      link: "https://youtube.com",
      title: "Youtube",
    },
  ],
  projects: {
    categories: [
      {
        name: "Architecture",
        slug: "architecture",
      },
      {
        name: "Interior",
        slug: "interior",
      },
      {
        name: "Decor",
        slug: "decor",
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
