import Currency from './currency/Currency';

function Header() {
  const currencies = [
    {
      src: '/svg/currency_gold_c.svg',
      number: 250,
      label: 'K',
      color: 'text-gold',
    },
    {
      src: '/svg/currency_credits_c.svg',
      number: 250,
      label: 'K',
      color: 'text-gray',
    },
    {
      src: '/svg/currency_freeXP_c.svg',
      number: 431.2,
      label: 'K',
      notification: true,
      color: 'text-green',
    },
    { src: '/svg/steel_c.svg', number: 50, label: 'K', color: 'text-white' },
    {
      src: '/svg/premium_c.svg',
      number: 359,
      label: 'DAYS',
      color: 'text-gold',
    },
    {
      src: '/svg/lootbox_c.svg',
      number: 0,
      notification: true,
      color: 'text-white',
    },
  ];

  return (
    <div className="flex mx-auto flex-col md:flex-row md:max-w-[90%]">
      <div className="md:w-[40%] flex font-bold items-center">
        <span className="text-4xl text-gold">16</span>
        <img
          className="px-2 h-20"
          src="/svg/cmd_badge_legend_4.svg"
          alt="Commander badge"
        />
        <div className="text-gold uppercase">
          <p className="text-4xl leading-7">Henk Pröpper</p>
          <p className="text-xl text-lightGold">Rank 16 Legendary Commander</p>
        </div>
      </div>

      <div className="md:w-[60%] mt-4 md:mt-auto flex flex-col md:flex-row items-center ">
        <div className="flex w-full md:w-auto justify-between md:justify-stretch">
          {currencies.map(c => (
            <Currency key={c.src} {...c} />
          ))}
        </div>
        <div className="flex flex-1 w-full md:w-auto justify-between items-center">
          <div className="flex border-l-[3px] items-center border-l-white">
            <img className="h-[3.5rem]" src="assets/avatar.png" alt="avatar" />
            <span className='text-white'>test_ivcy</span>
          </div>
          <span className='text-white cursor-pointer font-semibold text-lg'>Profile</span>
        </div>
      </div>
    </div>
  );
}

export default Header;
