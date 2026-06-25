import { useMediaQuery } from "@mui/material";
import {
  TableContainer,
  StyledDataGrid,
} from "./Common.Styled";

const CommonTable = ({
  rows = [],
  columns = [],
  getRowId,
  loading = false,
  hideFooter = true,
}) => {
  const isMobile = useMediaQuery("(max-width:600px)");

  return (
    <TableContainer>
      <StyledDataGrid
        autoHeight
        rows={rows}
        columns={columns}
        getRowId={getRowId}
        loading={loading}
        hideFooter={hideFooter}
        disableRowSelectionOnClick
        rowHeight={isMobile ? 45 : 60}
      />
    </TableContainer>
  );
};

export default CommonTable;