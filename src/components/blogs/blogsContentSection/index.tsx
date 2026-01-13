import React from "react";
import styles from "./blogsContentSection.module.scss";
import Image from "next/image";
import Link from "next/link";

interface Blog {
  id: number;
  title: string;
  date: string;
  content: string;
  topics: string;
  featured_image?: string;
  slug: string;
}

interface BlogsContentProps {
  BlogsContentData: Blog[];
}

const BlogsContent: React.FC<BlogsContentProps> = ({BlogsContentData}) => {
  // console.log(
  //   BlogsContentData,
  //   "BlogsContentDataBlogsContentDataBlogsContentData"
  // );

  return (
    <section className={styles.blogs_content_section}>
      <div className="tertiary-container">
        {BlogsContentData.length === 0 && BlogsContentData ? (
          <div className=" text-center d-block">
            <h5 className="text-center mb-5">
              Blogs are not Updated your selected date or topic
            </h5>
          </div>
        ) : (
          <div className={styles.need_uneven_grids}>
            {BlogsContentData.map((blog, index) => (
              <div key={blog.id} className={styles.link_div}>
                <Link href={`/blog/${blog.slug}`}>
                  <div
                    className={`${styles.brder_btm} ${
                      index === BlogsContentData.length - 1
                        ? styles.no_border
                        : ""
                    }`}>
                    <h2
                      className={styles.div_title}
                      dangerouslySetInnerHTML={{__html: `${blog.title}`}}></h2>
                    {blog.featured_image && (
                      <Image
                        src={blog.featured_image}
                        alt={blog.title}
                        className="mb-4 w-100"
                        width={416}
                        height={300}
                        priority
                      />
                    )}
                    <div
                      className={styles.date}
                      dangerouslySetInnerHTML={{__html: `${blog.date}`}}></div>
                    <div
                      className={styles.div_content}
                      dangerouslySetInnerHTML={{
                        __html: `${blog.content}`,
                      }}></div>
                    {blog.topics && (
                      <div className={styles.tag_div}>
                        <div
                          className={styles.tag_name}
                          dangerouslySetInnerHTML={{
                            __html: `${blog.topics}`,
                          }}></div>
                      </div>
                    )}
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogsContent;
