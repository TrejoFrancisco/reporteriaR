import { DataUsersResponse } from "./interfaces";
import { getDataUsers } from "../services/api/users";
import { TableUsers } from "./Table/TableUsers";
import { TooltipAddUser } from "./components/TooltipAddUser";
import { getDataRol } from "../services/api/role";
import { getDataGrupo } from "../services/api/group";

export const ListUsers = async ({
  search,
  pageNumber,
}: {
  pageNumber: string;
  search: string;
}) => {
  const paramsToGetData = {
    PageNumber: pageNumber,
    RowsPerPage: 10,
    Search: search,
  };

  const dataUsers: DataUsersResponse = await getDataUsers(paramsToGetData);

  const listRoles = await getDataRol();
  const listGroup = await getDataGrupo();

  return (
    <>
      <TableUsers
        {...dataUsers}
        pageNumber={pageNumber}
        dataGroup={listGroup}
        dataRol={listRoles}
      />
      <TooltipAddUser listGroup={listGroup} listRoles={listRoles} />
    </>
  );
};
