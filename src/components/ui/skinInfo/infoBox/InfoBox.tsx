interface InfoBoxProps {
  imgSrc: string;
  title: string;
  description: string;
}

export default function InfoBox({ imgSrc, title, description }: InfoBoxProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="size-12 shrink-0 grid place-items-center rounded">
        <img
          src={imgSrc}
          alt={title}
          className="max-w-full max-h-full object-contain"
          width={48}
          height={48}
        />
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
