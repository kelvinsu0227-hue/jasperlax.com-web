const place = /(\b(?:Ontario, California|Rancho Cucamonga|Chino Hills|Beverly Hills|Santa Monica|Orange County|San Bernardino|San Diego|Long Beach|Downtown LA|Los Angeles|Los Ángeles|San Pedro|Inland Empire|John Wayne|Disneyland|and LAX)\b|圣地亚哥|兰乔库卡蒙加|圣贝纳迪诺|洛杉矶|迪士尼乐园|サンディエゴ|ランチョクカモンガ|ディズニーランド|ロングビーチ|ロサンゼルス|ジョン・ウェイン|샌디에이고|디즈니랜드|로스앤젤레스)/g;

export default function HeadingPlaces({text}) {
  return text.split(place).map((part, i) =>
    i % 2 ? <span className="heading-place" key={i}>{part}</span> : part
  );
}
