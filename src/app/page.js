import { InputWithButton } from "@/components/custom/InputWithButton";
import InputSearch from "@/components/daisy/InputSearch";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex items-center justify-center px-2">
      <InputWithButton props={{inputLabel:'Buscar no Rede Ciência', buttonLabel:'Pesquisar'}}  />
    </div>
  );
}
