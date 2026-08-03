import {
  NutrimentalContainer,
  NutrimentalTitle,
  Paragraph,
  NutrimentalContent,
  NutrimentalTable,
  NutrimentalTableTitle,
  NutrimentalTableValue,
  NutrimentalItemContainer,
} from "./Nutrimental.elements";
import { nutrimentals } from "data/nutrimental";

const TableItem = (props) => {
  const { item } = props;
  return (
    <>
      <NutrimentalItemContainer>
        <NutrimentalTableTitle>{item.name}</NutrimentalTableTitle>
        <NutrimentalTableValue>{item.value}</NutrimentalTableValue>
      </NutrimentalItemContainer>
    </>
  );
};

const Nutrimental = () => {
  return (
    <>
      <NutrimentalContainer>
        <NutrimentalContent>
          <NutrimentalTitle>Información nutrimental</NutrimentalTitle>
          <Paragraph $fontWeight="bold">
            Vitalínea® Bebible Guayaba 217gr Valor promedio por porción de 217gr
            Porciones por envase: 1
          </Paragraph>
          <Paragraph $fontWeight="bold">Ingredientes:</Paragraph>
          <Paragraph>
            Ingredientes: Leche descremada pasteurizada y/o reconstituida
            pasteurizada de vaca. 3.5% preparado de fruta guayaba (acesulfame K
            y sucralosa (27.2mg/100g)), crema, almidón modificado, maltodextrina
            y cultivos lácticos.
          </Paragraph>
        </NutrimentalContent>
        <NutrimentalTable>
          {nutrimentals.map((item) => {
            return <TableItem key={item.name} item={item} />;
          })}
        </NutrimentalTable>
      </NutrimentalContainer>
    </>
  );
};

export default Nutrimental;
