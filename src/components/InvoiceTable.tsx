import { Table, Paragraph } from "@unlayer/react-elements";
import { colors } from "../theme/colors";

interface InvoiceItem {
  name: string;
  quantity: number;
  price: number;
  total: number;
}

interface InvoiceTableProps {
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  currency?: string;
  fontSize?: string;
  cellPaddingLeft?: string;
}

// Shows enough decimals to avoid rounding tiny unit prices (like $0.002) down to $0.00
const formatPrice = (value: number, currency: string) => {
  const decimals = value !== 0 && Math.abs(value) < 0.01 ? 4 : 2;
  return `${currency}${value.toFixed(decimals)}`;
};

// Table has no fontSize/padding props (padding is explicitly omitted from
// its type) — cell size and left inset are both applied via an inline-styled
// span wrapped around each cell's string instead.
const cell = (text: string, fontSize: string, paddingLeft: string) =>
  `<span style="font-size:${fontSize};display:inline-block;padding-left:${paddingLeft};">${text}</span>`;

export const InvoiceTable = ({
  items,
  subtotal,
  tax,
  total,
  currency = "$",
  fontSize = "12px",
  cellPaddingLeft = "10px",
}: InvoiceTableProps) => {
  const headers = ["Item", "Qty", "Price", "Total"].map((h) =>
    cell(h, fontSize, cellPaddingLeft),
  );
  const data = items.map((item) => [
    cell(item.name, fontSize, cellPaddingLeft),
    cell(String(item.quantity), fontSize, cellPaddingLeft),
    cell(formatPrice(item.price, currency), fontSize, cellPaddingLeft),
    cell(`${currency}${item.total.toFixed(2)}`, fontSize, cellPaddingLeft),
  ]);

  return [
    <div key="invoice-table-spacer-top" style={{ height: "16px" }} />,
    <Table
      key="invoice-table"
      headers={headers}
      data={data}
      columns={4}
      rows={items.length}
      enableHeader={true}
    />,
    <div key="invoice-spacer" style={{ height: "24px" }} />,
    <div
      key="invoice-subtotal"
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "8px 4px",
      }}
    >
      <Paragraph
        html="Subtotal"
        fontSize="12px"
        fontWeight={600}
        color={colors.textPrimary}
      />
      <Paragraph
        html={`${currency}${subtotal.toFixed(2)}`}
        fontSize="12px"
        color={colors.textPrimary}
      />
    </div>,
    <div
      key="invoice-tax"
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "8px 4px",
        borderTop: `1px solid ${colors.border}`,
      }}
    >
      <Paragraph
        html="Tax"
        fontSize="12px"
        fontWeight={600}
        color={colors.textPrimary}
      />
      <Paragraph
        html={`${currency}${tax.toFixed(2)}`}
        fontSize="12px"
        color={colors.textPrimary}
      />
    </div>,
    <div key="invoice-total-spacer" style={{ height: "10px" }} />,
    <div
      key="invoice-total"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: colors.surfaceLight,
        padding: "16px 18px",
        borderRadius: "10px",
      }}
    >
      <Paragraph
        html="Total"
        fontSize="14px"
        fontWeight={700}
        color={colors.textPrimary}
      />
      <Paragraph
        html={`${currency}${total.toFixed(2)}`}
        fontSize="15px"
        fontWeight={700}
        color={colors.accent}
      />
    </div>,
  ];
};
