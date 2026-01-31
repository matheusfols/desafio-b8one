import { TitleMainProps } from "@/types/layout/titleMain";

const TitleMain = (props: TitleMainProps) => {
  const { title, subTitle } = props;

  return (
    <div className="mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8 text-center" id="products">
      <h2 className="title-main text-3xl font-black tracking-tight text-text-main dark:text-white sm:text-4xl">
        {title}
      </h2>
      <div className="mt-4 mx-auto h-1 w-24 rounded-full bg-primary"></div>
      {subTitle && <p className="subtitle-main mt-4 text-text-muted">{subTitle}</p>}
    </div>
  );
};

export default TitleMain;
