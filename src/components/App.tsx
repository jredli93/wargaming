import { useMemo, useState } from 'react';
import Avatar from './ui/avatar/Avatar';
import Header from './ui/header/Header';
import SkinInfo from './ui/skinInfo/SkinInfo';
import SkinSelector from './ui/skinSelector/SkinSelector';

export type Commander = {
  id: number;
  name: string;
  avatar: string;
  thumb: string;
  inStock?: boolean;
};

function App() {
  const commanders = useMemo<Commander[]>(
    () => [
      {
        id: 0,
        name: 'Henk Pröpper',
        avatar: '/assets/HenkPropper.png',
        thumb: '/assets/HenkPropper_mini.png',
      },
      {
        id: 1,
        name: 'Angela Lutti',
        avatar: '/assets/AngelaLutti.png',
        thumb: '/assets/AngelaLutti_mini.png',
      },
      {
        id: 2,
        name: 'Athena',
        avatar: '/assets/Athena.png',
        thumb: '/assets/Athena_mini.png',
      },
      {
        id: 3,
        name: 'Baradun',
        avatar: '/assets/Baradun.png',
        thumb: '/assets/Baradun_mini.png',
      },
      {
        id: 4,
        name: 'Blacksmith',
        avatar: '/assets/Blacksmith.png',
        thumb: '/assets/Blacksmith_mini.png',
      },
      {
        id: 5,
        name: 'Farmer',
        avatar: '/assets/Farmer.png',
        thumb: '/assets/Farmer_mini.png',
      },
      {
        id: 6,
        name: 'Alexander Gromov',
        avatar: '/assets/AlexanderGromov.png',
        thumb: '/assets/AlexanderGromov_mini.png',
      },
      {
        id: 7,
        name: 'Poseidon',
        avatar: '/assets/Poseidon.png',
        thumb: '/assets/Poseidon_mini.png',
      },
      {
        id: 8,
        name: 'Zeus',
        avatar: '/assets/Zeus.png',
        thumb: '/assets/Zeus_mini.png',
      },
    ],
    []
  );

  const [selectedIndex, setSelectedIndex] = useState(1);

  const [appliedIndex, setAppliedIndex] = useState<number | null>(null);

  const selected = commanders[selectedIndex];

  return (
    <div className="bg-screen px-8 pt-8 bg-cover w-full bg-center">
      <Header />
      <div className="max-w-[90%] flex-col md:flex-row items-center md:items-stretch mx-auto flex gap-6">
        <Avatar imgSrc={selected.avatar} alt={selected.name} />

        <SkinSelector
          items={commanders}
          selectedIndex={selectedIndex}
          onSelect={setSelectedIndex}
          appliedIndex={appliedIndex}
          onApply={setAppliedIndex}
        />

        <SkinInfo
          commander={selected}
          index={selectedIndex}
          total={commanders.length}
          appliedIndex={appliedIndex}
          onApply={setAppliedIndex}
        />
      </div>
    </div>
  );
}

export default App;
