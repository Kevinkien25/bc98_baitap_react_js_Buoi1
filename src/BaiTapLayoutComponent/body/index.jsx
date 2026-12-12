import Banner from "../banner";
import Item from "../item";

const CARD_ITEMS = [
  {
    id: 1,
    title: "Card title",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.",
    buttonText: "Find Out More!",
  },
  {
    id: 2,
    title: "Card title",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto.",
    buttonText: "Find Out More!",
  },
  {
    id: 3,
    title: "Card title",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque.",
    buttonText: "Find Out More!",
  },
  {
    id: 4,
    title: "Card title",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto.",
    buttonText: "Find Out More!",
  },
];

export default function Body() {
  return (
    <main className="flex-grow-1">
      <div className="container">
        <Banner />
        <div className="row text-center">
          {CARD_ITEMS.map((item) => (
            <Item
              key={item.id}
              title={item.title}
              description={item.description}
              buttonText={item.buttonText}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
