import ItemCard from "../common/item-card";
import { useTranslation } from "react-i18next";

const professors = {
  rafat_alrousan: {
    email: "rafat.r@yu.edu.jo",
    image: "dr.rafat_alrousan_image.webp",
  },
  raidah_alramadan: {
    email: "raidarmdn@yu.edu.jo",
    image: "",
  },
  ahmad_alharahsheh: {
    email: "harahsheh77@yu.edu.jo",
    image: "dr.ahmad_harahsha_image.webp",
  },
  mahmoud_kanakri: {
    email: "mahmoud.k@yu.edu.jo",
    image: "dr.mahmoud_kanakri_image.webp",
  },
  fadia_huwari: {
    email: "fadiah@yu.edu.jo",
    image: "",
  },
  mona_malkawi: {
    email: "monanm@yu.edu.jo",
    image: "",
  },
  bilal_sayaheen: {
    email: "bsayaheen@yu.edu.jo",
    image: "dr.bilal_alsyaheen_image.webp",
  },
  ibrahim_darwish: {
    email: "darwish1470@yu.edu.jo",
    image: "dr.ibrahim_darwish_image.webp",
  },
  mohammad_sarayrah: {
    email: "saraireh@yu.edu.jo",
    image: "",
  },
  somia_alqudah: {
    email: "somia.qudah@yu.edu.jo",
    image: "",
  },
  mohammad_obeidat: {
    email: "mmobeidat@yu.edu.jo",
    image: "dr.mohammed_obaidat_image.webp",
  },
  nansy_mosleh: {
    email: "nansi.mesleh@yu.edu.jo",
    image: "",
  },
  anjad_mahasneh: {
    email: "anjadmahasneh@yu.edu.jo",
    image: "",
  },
  mohammad_alkaran: {
    email: "mquran@yu.edu.jo",
    image: "dr.mohammed_qaraan_image.webp",
  },
  mohammed_albatineh: {
    email: "m_bataineh@yu.edu.jo",
    image: "dr.mohammed_bataineh_image.webp",
  },
};
export default function FacultyList() {
  const { t } = useTranslation("faculty");
  return (
    <div className="row g-4 py-5 row-cols-1 row-cols-md-2 row-cols-lg-3">
      {Object.entries(professors).map(([key, prof]) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const title = `members.${key}` as any;
        return (
          <ItemCard
            isCircle={true}
            key={key}
            title={t(title)}
            courseCode={prof.email}
            src={prof.image && `/profs/${prof.image}`}
            hasLink={false}
          />
        );
      })}
    </div>
  );
}
