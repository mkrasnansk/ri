import Link from "next/link";
import { authors } from "@/data/posts/authors/data";
import { blogPosts } from "@/data/posts/posts";
import { generateArchive } from "@/libs/utils";
import dayjs from "dayjs";
import AppData from "../../data";

async function Sidebar() {
  const archives = generateArchive(blogPosts);

  const sortPosts = blogPosts.sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <>
      {/* sidebar */}
      <div className="mil-sidebar-frame">
        <h6 className="mil-upper mil-up mil-mb-30">Informácie</h6>

        <ul className="mil-list mil-dark mil-up mil-mb-30">
          <li className="mil-text-sm">
            <a href="mailto:modernydom.com@gmail.com">modernydom.com@gmail.com</a>
          </li>
        </ul>

        <div className="mil-divider-lg mil-up mil-mb-30"></div>

        {/* <SearchBarModule /> */}

        {/* <div className="mil-divider-lg mil-up mil-mb-30"></div> */}

        <h6 className="mil-upper mil-up mil-mb-30">Posledné príspevky</h6>
        <ul className="mil-list mil-list-type-2 mil-dark mil-up mil-mb-30">
          {sortPosts.slice(0, 4).map((item, key) => (
            <li key={`sidebar-posts-item-${key}`}>
              <div className="mil-text-sm mil-mb-10">
                <Link href={`/blog/${item.id}`}>{item.title}</Link>
              </div>
              <div className="mil-additional-text mil-text-xs mil-upper mil-mb-15">
                {dayjs(item.date).format("DD. MM. YYYY")}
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

        <h6 className="mil-upper mil-up mil-mb-30">Sociálne média</h6>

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
