import { Suspense } from "react";

import AppData from "@/data/app.json";
import Link from "next/link";

import Date from "@/libs/date";
import SearchBarModule from "./SearchBar";

async function Sidebar() {
  const archives = [
    { id: "4-2022", month: "April", year: "2022" },
    { id: "3-2022", month: "March", year: "2022" },
    { id: "2-2022", month: "February", year: "2022" },
    { id: "1-2022", month: "January", year: "2022" },
  ];
  const posts = [
    {
      id: "explore-new-design-in-urbanism",
      title: "Explore new design in ridomy",
      date: "2022-04-02",
      image: "/img/covers/1.jpg",
      categories: ["Urban"],
      tags: ["Branding", "UI", "Design"],
      author: "Nguta Ithya",
      short:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius sequi commodi dignissimos.",
      introTitle:
        'Explore new <span class="mil-accent">design</span><br> in ridomy',
    },
    {
      id: "design-a-perfect-home",
      title: "Design a perfect home",
      date: "2022-04-02",
      image: "/img/covers/3.jpg",
      categories: ["Urban"],
      tags: ["Branding", "Design", "Development", "UI"],
      author: "Charlie Williams",
      short:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius sequi commodi dignissimos.",
      introTitle: 'Design a <span class="mil-accent">perfect</span> home',
    },
    {
      id: "tips-for-planning-a-project",
      title: "Tips for Planning a Project",
      date: "2022-03-02",
      image: "/img/covers/2.jpg",
      categories: ["Urban"],
      tags: ["Design", "UI"],
      author: "Charlie Williams",
      short:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius sequi commodi dignissimos.",
      introTitle:
        'Play to Your Strengths and<br> <span class="mil-thin">Supercharge</span> Your <span class="mil-thin">Business</span>',
    },
    {
      id: "new-construction-and-interior-design-idea",
      title: "New Construction and interior design idea",
      date: "2022-03-02",
      image: "/img/covers/7.jpg",
      categories: ["Technology"],
      tags: ["Construction", "Design"],
      author: "Tamzyn French",
      short:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius sequi commodi dignissimos.",
      introTitle:
        'New Construction and <span class="mil-accent">interior</span> design idea',
    },
    {
      id: "modern-architectural-design",
      title: "Modern Architectural Design",
      date: "2022-02-02",
      image: "/img/covers/8.jpg",
      categories: ["Design"],
      tags: ["Design", "Development"],
      author: "Charlie Williams",
      short:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius sequi commodi dignissimos.",
      introTitle:
        'Modern <span class="mil-accent">Architectural</span><br>Design',
    },
    {
      id: "design-with-community-in-mind",
      title: "Design with community in mind",
      date: "2022-02-02",
      image: "/img/covers/1.jpg",
      categories: ["Technology"],
      tags: ["Design", "UI"],
      author: "Peter Stanbridge",
      short:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius sequi commodi dignissimos.",
      introTitle:
        'Design with <span class="mil-accent">community</span> in mind',
    },
    {
      id: "the-office-renaissance",
      title: "The office renaissance",
      date: "2022-01-02",
      image: "/img/covers/4.jpg",
      categories: ["Architecture"],
      tags: ["Development", "Design"],
      author: "Nguta Ithya",
      short:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius sequi commodi dignissimos.",
      introTitle:
        'Play to Your Strengths and<br> <span class="mil-thin">Supercharge</span> Your <span class="mil-thin">Business</span>',
    },
    {
      id: "the-infrastructure-that-powers-the-world",
      title: "The Infrastructure That Powers The World",
      date: "2022-01-02",
      image: "/img/covers/2.jpg",
      categories: ["Architecture"],
      tags: ["Branding", "Construction", "Development", "UI"],
      author: "Peter Stanbridge",
      short:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eius sequi commodi dignissimos.",
      introTitle:
        'The Infrastructure <br> that <span class="mil-accent">Powers</span> the <br>World',
    },
  ];
  const tags = [
    { id: "ui", title: "UI" },
    { id: "development", title: "Development" },
    { id: "design", title: "Design" },
    { id: "construction", title: "Construction" },
    { id: "branding", title: "Branding" },
  ];
  const authors = [
    {
      id: "tamzyn-french",
      title: "Tamzyn French",
      avatar: "/img/faces/5.jpg",
    },
    {
      id: "peter-stanbridge",
      title: "Peter Stanbridge",
      avatar: "/img/faces/3.jpg",
    },
    {
      id: "nguta-ithya",
      title: "Nguta Ithya",
      avatar: "/img/faces/4.jpg",
    },
    {
      id: "charlie-williams",
      title: "Charlie Williams",
      avatar: "/img/faces/2.jpg",
    },
  ];

  return (
    <>
      {/* sidebar */}
      <div className="mil-sidebar-frame">
        <h6 className="mil-upper mil-up mil-mb-30">Informácie</h6>

        <ul className="mil-list mil-dark mil-up mil-mb-30">
          <li className="mil-text-sm">
            <a href="mailto:ridomy.sk@gmail.com">ridomy.sk@gmail.com</a>
          </li>
        </ul>

        <div className="mil-divider-lg mil-up mil-mb-30"></div>

        {/* <SearchBarModule /> */}

        {/* <div className="mil-divider-lg mil-up mil-mb-30"></div> */}

        <h6 className="mil-upper mil-up mil-mb-30">Posledné príspevky</h6>
        <ul className="mil-list mil-list-type-2 mil-dark mil-up mil-mb-30">
          {posts.slice(0, 4).map((item, key) => (
            <li key={`sidebar-posts-item-${key}`}>
              <div className="mil-text-sm mil-mb-10">
                <Link href={`/blog/${item.id}`}>{item.title}</Link>
              </div>
              <div className="mil-additional-text mil-text-xs mil-upper mil-mb-15">
                <Date dateString={item.date} />
              </div>
            </li>
          ))}
        </ul>

        <div className="mil-divider-lg mil-up mil-mb-30"></div>

        <h6 className="mil-upper mil-up mil-mb-30">Archívy</h6>

        <ul className="mil-list mil-dark mil-up mil-mb-30">
          {archives.map((item, key) => (
            <li className="mil-text-sm" key={`sidebar-archives-item-${key}`}>
              <Link href={`/blog/archive/${item.id}`}>
                {item.month}, {item.year}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mil-divider-lg mil-up mil-mb-30"></div>

        <h6 className="mil-upper mil-up mil-mb-30">Autori</h6>

        <ul className="mil-list mil-dark mil-mb-30">
          {authors.map((item, key) => (
            <li
              className="mil-text-sm mil-up mil-mb-10"
              key={`sidebar-author-item-${key}`}
            >
              <img
                src={item.avatar}
                alt={item.title}
                className="mil-pub-author"
              />
              <Link href={`/blog/author/${item.id}`}>{item.title}</Link>
            </li>
          ))}
        </ul>

        <div className="mil-divider-lg mil-up mil-mb-30"></div>

        <h6 className="mil-upper mil-up mil-mb-30">Social Media</h6>

        <ul className="mil-list mil-dark mil-up">
          {AppData.social.map((item, key) => (
            <li className="mil-text-sm" key={`sidebar-social-item-${key}`}>
              <a href={item.link} target="_blank">
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
      {/* sidebar end */}
    </>
  );
}
export default Sidebar;

async function getAllArchives() {
  const archivesData = await getSortedArchivesData();

  if (!archivesData) {
    return [];
  } else {
    return archivesData;
  }
}

async function getAllTags() {
  const tagsData = await getSortedTagsData();

  if (!tagsData) {
    return [];
  } else {
    return tagsData;
  }
}

async function getAllAuthors() {
  const authorsData = await getSortedAuthorsData();

  if (!authorsData) {
    return [];
  } else {
    return authorsData;
  }
}

async function getAllRecentPosts() {
  const postsData = await getSortedPostsData();

  if (!postsData) {
    return [];
  } else {
    return postsData;
  }
}
