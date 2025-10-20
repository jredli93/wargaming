type AvatarProps = {
  imgSrc: string;
  alt?: string;
};

function Avatar({ imgSrc, alt = 'Commander' }: AvatarProps) {
  return (
    <div className="md:w-[40%]">
      <img className="max-w-full h-auto block" src={imgSrc} alt={alt} />
    </div>
  );
}

export default Avatar;
