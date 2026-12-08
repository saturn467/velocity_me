import Image from "next/image";
import Link from "next/link";

const slots = [
  {id: 1, name: "Lesson", url: "/Lesson", unlocked: true},
]

export function Home() {
  return (
      <div>
        {
          lessons.map(({id, name, url, unlocked}) => {
            unlocked ? {<Link href={url}>{name}</Link>} :
            {
              <Link href={null}>locked</Link>
            }
          })
        }
      </div>
  );
}
