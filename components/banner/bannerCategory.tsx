import { BannerCategoryProps } from "@/types/components/bannerCategory";
import Image from "next/image";

const BannerCategory = (props: BannerCategoryProps) => {
  const { title, alt, src = "/images/banners/category/", fileName, href, target } = props;

  return (
    <>
      <div id="BannerCategory" className="banner-category w-full h-relative">
        <div className="banner-category-box mx-auto max-w-7xl px-0 sm:px-6 lg:px-8 pt-0 sm:pt-6">
          <div className="banner-category-content relative aspect-21/9 sm:aspect-4/1 w-full overflow-hidden rounded-none sm:rounded-2xl bg-slate-100 dark:bg-slate-800 shadow-soft">
            {href ? (
              <a href={href} target={target || "_self"} rel="noopener noreferrer" title={title}>
                <Image
                  src={`${src}${fileName}`}
                  alt={alt}
                  className="banner-category-image object-cover w-full h-full transition-transform duration-500 ease-in-out hover:scale-105"
                  fill
                  priority
                />
              </a>
            ) : (
              <Image
                src={`${src}${fileName}`}
                alt={alt}
                className="banner-category-image object-cover w-full h-full transition-transform duration-500 ease-in-out hover:scale-105"
                fill
                priority
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default BannerCategory;
