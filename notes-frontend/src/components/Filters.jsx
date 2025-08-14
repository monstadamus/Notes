import { Input, Select } from "@chakra-ui/react";

export default function Filters({ filter, setFilter }) {
  return (
    <div className="flex flex-col gap-5">
      <Input
        placeholder="Поиск"
        onChange={(e) => setFilter({ ...filter, search: e.target.value })}
        focusBorderColor="blue.500"
        borderColor="gray.300"
        borderWidth={2}
        _placeholder={{ color: "gray.500" }}
        color="black"
        bg="white"
        _hover={{ borderColor: "gray.400" }}
      />
      <Select
        onChange={(e) => setFilter({ ...filter, sortOrder: e.target.value })}
        focusBorderColor="blue.500"
        borderColor="gray.300"
        borderWidth={2}
        _placeholder={{ color: "gray.500" }}
        color="black"
        bg="white"
        _hover={{ borderColor: "gray.400" }}
      >
        <option
          value="desc"
          style={{ backgroundColor: "white", color: "black" }}
          _hover={{ bg: "gray.100" }}
        >
          Сначала новые
        </option>
        <option
          value="asc"
          style={{ backgroundColor: "white", color: "black" }}
          _hover={{ bg: "gray.100" }}
        >
          Сначала старые
        </option>
      </Select>
    </div>
  );
}