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
        link: "/catalog",
        children: [
          {
            label: (
              <div>
                {" "}
                Zoznam <span className=" font-bold text-[14px]">DREVO</span>
                domov
              </div>
            ),
            link: "/catalog",
          },
          {
            label: "Rozšírenia výstavby",
            link: "/catalog/accessories",
          },
          {
            label: "Služby",
            link: "/catalog/services",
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
            label: "Tím",
            link: "/team",
          },
          {
            label: "Služby",
            link: "/catalog/services",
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
        name: "drevodomy",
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
