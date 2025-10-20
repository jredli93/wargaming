interface InfoBoxProps {
  imgSrc: string;
  title: string;
  description: string;
}

export default function InfoBox({ imgSrc, title, description }: InfoBoxProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 grid min-w-[15%] place-items-center">
        <img src={imgSrc} alt={title} className="h-12 w-12 object-contain" />
      </div>
      <div>
        <h3 className="text-sm font-semibold text-white uppercase tracking-wide">
          {title}
        </h3>
        <p className="text-sm text-textGray">{description}</p>
      </div>
    </div>
  );
}
