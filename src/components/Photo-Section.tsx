import { Stack } from "../styled";
import Photo from "./Photo";
import type { PhotoSectionProps } from "./type";

const PhotoSection = ({ row }: PhotoSectionProps) => {
  return (
    <Stack justify="flex-start" spacing="20px">
      {row.map((card) => {
        return <Photo key={card.id} {...card} />;
      })}
    </Stack>
  )
}

export default PhotoSection;