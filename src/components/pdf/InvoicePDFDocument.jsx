import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { numberToWordsINR } from '../../utils/invoiceCalculations';

const styles = StyleSheet.create({
  page: {
    size: 'A4',
    paddingTop: 14,
    paddingBottom: 34,
    paddingHorizontal: 24,
    fontFamily: 'Helvetica',
    fontSize: 10,
    color: '#000000',
    backgroundColor: '#FFFFFF',
    lineHeight: 1.25,
  },
  container: {
    borderWidth: 1,
    borderColor: '#000000',
  },
  // Header styles
  header: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    textAlign: 'center',
    borderBottomWidth: 1,
    borderColor: '#000000',
  },
  businessName: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 14,
    textTransform: 'uppercase',
    lineHeight: 1.35,
    marginBottom: 5,
    letterSpacing: 0.5,
  },
  businessAddress: {
    fontSize: 9,
    color: '#222222',
    lineHeight: 1.3,
    marginBottom: 3,
    maxWidth: 400,
    alignSelf: 'center',
  },
  businessContact: {
    fontSize: 9,
    color: '#222222',
  },
  // Banner
  banner: {
    backgroundColor: '#F3F4F6',
    paddingVertical: 2,
    borderBottomWidth: 1,
    borderColor: '#000000',
    textAlign: 'center',
  },
  bannerText: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  // Two Column Meta Grid (Row 1: Invoice Meta & Transportation Mode)
  metaGrid: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#000000',
  },
  metaLeft: {
    flex: 1,
    padding: 3.5,
    borderRightWidth: 1,
    borderColor: '#000000',
  },
  metaRight: {
    flex: 1,
    padding: 3.5,
    backgroundColor: '#FAFAFA',
  },
  metaRow: {
    flexDirection: 'row',
    marginBottom: 1,
  },
  metaLabel: {
    fontFamily: 'Helvetica-Bold',
    width: 85,
    fontSize: 10,
  },
  metaValue: {
    flex: 1,
    fontSize: 10,
  },
  metaHeading: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 9.5,
    textTransform: 'uppercase',
    color: '#4B5563',
    marginBottom: 1.5,
    paddingBottom: 1,
    borderBottomWidth: 0.5,
    borderColor: '#E5E7EB',
  },
  // Parties Grid (Row 2: Billed To & Shipped To)
  partyGrid: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#000000',
  },
  partyLeft: {
    flex: 1,
    padding: 3.5,
    borderRightWidth: 1,
    borderColor: '#000000',
  },
  partyRight: {
    flex: 1,
    padding: 3.5,
    backgroundColor: '#FAFAFA',
  },
  // Table
  table: {
    width: '100%',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderBottomWidth: 1,
    borderColor: '#000000',
    alignItems: 'stretch',
    minHeight: 16,
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    lineHeight: 1.15,
  },
  // Table Cell Base & Column Widths
  cellBase: {
    justifyContent: 'center',
    borderRightWidth: 0.5,
    borderColor: '#000000',
    paddingVertical: 3,
  },
  rowCell: {
    justifyContent: 'flex-start',
    paddingVertical: 3.5,
  },
  colNo: { width: '4%', alignItems: 'center', paddingHorizontal: 1 },
  colDesc: { flex: 1, alignItems: 'flex-start', paddingHorizontal: 4 },
  colHsn: { width: '10%', alignItems: 'center', paddingHorizontal: 2 },
  colQty: { width: '6%', alignItems: 'center', paddingHorizontal: 2 },
  colUom: { width: '6%', alignItems: 'center', paddingHorizontal: 2 },
  colRate: { width: '10%', alignItems: 'flex-end', paddingHorizontal: 4 },
  colTaxable: { width: '12%', alignItems: 'flex-end', paddingHorizontal: 4 },
  colCgst: { width: '10%', alignItems: 'flex-end', paddingHorizontal: 3 },
  colSgst: { width: '10%', alignItems: 'flex-end', paddingHorizontal: 3 },
  colTotal: { width: '12%', alignItems: 'flex-end', paddingHorizontal: 4, borderRightWidth: 0 },

  tableTotalRow: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#000000',
    alignItems: 'stretch',
    minHeight: 14,
  },
  // Bottom Section
  bottomSection: {
    flexDirection: 'row',
  },
  bottomLeft: {
    flex: 1.1,
    padding: 3.5,
    borderRightWidth: 1,
    borderColor: '#000000',
    justifyContent: 'space-between',
  },
  bottomRight: {
    flex: 0.9,
    justifyContent: 'space-between',
  },
  wordsContainer: {
    marginBottom: 2.5,
  },
  wordsBox: {
    fontSize: 10,
    lineHeight: 1.1,
  },
  bankBox: {
    marginBottom: 2.5,
  },
  bankHeader: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 10.5,
    textDecoration: 'underline',
    marginBottom: 1.5,
  },
  bankRow: {
    flexDirection: 'row',
    marginBottom: 0.5,
  },
  bankLabel: {
    width: 72,
    fontSize: 9.5,
    color: '#4B5563',
  },
  bankValue: {
    flex: 1,
    fontSize: 9.5,
    fontFamily: 'Helvetica-Bold',
  },
  declarationText: {
    fontSize: 9.5,
    color: '#111827',
    fontFamily: 'Helvetica-Oblique',
  },
  // Calculation summary (2-column grid with vertical divider)
  summaryTable: {
    borderBottomWidth: 1,
    borderColor: '#000000',
  },
  summaryRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#000000',
    fontSize: 10,
  },
  summaryLabelCell: {
    flex: 1,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRightWidth: 1,
    borderColor: '#000000',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  summaryValueCell: {
    width: '38%',
    paddingHorizontal: 6,
    paddingVertical: 2,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  grandTotalRow: {
    flexDirection: 'row',
    fontFamily: 'Helvetica-Bold',
    fontSize: 10.5,
  },
  signatoryContainer: {
    paddingTop: 6,
    paddingBottom: 10,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'flex-start',
    minHeight: 115,
  },
  signatoryCompany: {
    fontFamily: 'Helvetica-Bold',
    fontSize: 10.5,
    textTransform: 'uppercase',
    textAlign: 'center',
    marginBottom: 14,
  },
  signatoryLabel: {
    fontSize: 9.5,
    color: '#374151',
    textAlign: 'center',
  },
  pageFooter: {
    position: 'absolute',
    top: 816,
    left: 24,
    right: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: 9.5,
    color: '#4B5563',
  },
});

function formatNum(val) {
  const n = Number(val) || 0;
  return n.toFixed(2);
}

function formatDateStr(dateVal) {
  if (!dateVal) return '';
  const d = new Date(dateVal);
  if (isNaN(d.getTime())) return String(dateVal);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function InvoicePDFDocument({ invoice, items = [], businessSettings = {} }) {
  const totalQty = items.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
  const unroundedTotal = Number(
    (
      (Number(invoice?.taxable_value) || 0) +
      (Number(invoice?.total_cgst) || 0) +
      (Number(invoice?.total_sgst) || 0)
    ).toFixed(2)
  );
  const signedRoundOff = Number(
    ((Number(invoice?.grand_total) || 0) - unroundedTotal).toFixed(2)
  );

  return (
    <Document title={`Invoice ${invoice?.invoice_number || ''}`}>
      <Page size="A4" style={styles.page}>
        <View style={styles.container}>
          {/* Header Details (Repeats on every page if invoice exceeds to next page) */}
          <View fixed>
            {/* 1. Header: Store Branding */}
            <View style={styles.header}>
              <Text style={styles.businessName}>
                {businessSettings?.business_name || 'WANDOOR PAPER MART'}
              </Text>
              <Text style={styles.businessAddress}>
                {businessSettings?.address || 'Main Road, Near Bus Stand, Wandoor, Malappuram, Kerala - 679328'}
              </Text>
              <Text style={styles.businessContact}>
                Mobile: {businessSettings?.mobile || '9876543210'}
              </Text>
            </View>

            {/* 2. Banner */}
            <View style={styles.banner}>
              <Text style={styles.bannerText}>TAX INVOICE</Text>
            </View>

            {/* 3. Metadata Grid (Row 1: Invoice Meta & Transportation Mode) */}
            <View style={styles.metaGrid}>
              <View style={styles.metaLeft}>
                <View style={styles.metaRow}>
                  <Text style={styles.metaLabel}>GST No :</Text>
                  <Text style={[styles.metaValue, { fontFamily: 'Helvetica-Bold' }]}>
                    {businessSettings?.gst_no || '32ABCDE1234F1Z5'}
                  </Text>
                </View>
                <View style={styles.metaRow}>
                  <Text style={styles.metaLabel}>Invoice No :</Text>
                  <Text style={[styles.metaValue, { fontFamily: 'Helvetica-Bold' }]}>
                    {invoice?.invoice_number || '-'}
                  </Text>
                </View>
                <View style={styles.metaRow}>
                  <Text style={styles.metaLabel}>Invoice Date :</Text>
                  <Text style={styles.metaValue}>
                    {formatDateStr(invoice?.invoice_date)}
                  </Text>
                </View>
              </View>

              <View style={styles.metaRight}>
                <Text style={styles.metaHeading}>Transportation Mode</Text>
                <View style={styles.metaRow}>
                  <Text style={[styles.metaLabel, { width: 120 }]}>Vehicle No. :</Text>
                  <Text style={styles.metaValue}>{invoice?.vehicle_no || ''}</Text>
                </View>
                <View style={styles.metaRow}>
                  <Text style={[styles.metaLabel, { width: 120 }]}>Date & Time of Supply :</Text>
                  <Text style={styles.metaValue}>{invoice?.supply_date ? formatDateStr(invoice.supply_date) : ''}</Text>
                </View>
              </View>
            </View>

            {/* 4. Parties Grid (Row 2: Billed To & Shipped To) */}
            <View style={styles.partyGrid}>
              {/* Bottom Left: Receiver (Billed To) */}
              <View style={styles.partyLeft}>
                <Text style={styles.metaHeading}>Details Of Receiver (Billed To)</Text>
                <View style={styles.metaRow}>
                  <Text style={[styles.metaLabel, { width: 55 }]}>Name :</Text>
                  <Text style={[styles.metaValue, { fontFamily: 'Helvetica-Bold' }]}>
                    {invoice?.customer_name || '-'}
                  </Text>
                </View>
                {Boolean(invoice?.customer_address) && (
                  <View style={styles.metaRow}>
                    <Text style={[styles.metaLabel, { width: 55 }]}>Address :</Text>
                    <Text style={styles.metaValue}>{invoice.customer_address}</Text>
                  </View>
                )}
                {Boolean(invoice?.customer_mobile) && (
                  <View style={styles.metaRow}>
                    <Text style={[styles.metaLabel, { width: 55 }]}>Mobile :</Text>
                    <Text style={styles.metaValue}>{invoice.customer_mobile}</Text>
                  </View>
                )}
                {Boolean(invoice?.customer_gst_no) && (
                  <View style={styles.metaRow}>
                    <Text style={[styles.metaLabel, { width: 55 }]}>GST No :</Text>
                    <Text style={[styles.metaValue, { fontFamily: 'Helvetica-Bold' }]}>
                      {invoice.customer_gst_no}
                    </Text>
                  </View>
                )}
                <View style={styles.metaRow}>
                  <Text style={[styles.metaLabel, { width: 55 }]}>State :</Text>
                  <Text style={styles.metaValue}>Kerala (32)</Text>
                </View>
              </View>

              {/* Bottom Right: Consignee (Shipped To) */}
              <View style={styles.partyRight}>
                <Text style={styles.metaHeading}>Details of Consignee (Shipped To)</Text>
                <View style={styles.metaRow}>
                  <Text style={[styles.metaLabel, { width: 55 }]}>Name :</Text>
                  <Text style={[styles.metaValue, { fontFamily: 'Helvetica-Bold' }]}>
                    {invoice?.consignee_name || ''}
                  </Text>
                </View>
                <View style={styles.metaRow}>
                  <Text style={[styles.metaLabel, { width: 55 }]}>Address :</Text>
                  <Text style={styles.metaValue}>
                    {invoice?.consignee_address || ''}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* 5. Line Items Table */}
          <View style={styles.table}>
            {/* Table Header: fixed repeats this header across multiple pages */}
            <View style={styles.tableHeader} fixed>
              <View style={[styles.cellBase, styles.colNo]}>
                <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5, textAlign: 'center' }}>No</Text>
              </View>
              <View style={[styles.cellBase, styles.colDesc]}>
                <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5 }}>Description Of Goods</Text>
              </View>
              <View style={[styles.cellBase, styles.colHsn]}>
                <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5, textAlign: 'center' }}>HSN Code</Text>
              </View>
              <View style={[styles.cellBase, styles.colQty]}>
                <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5, textAlign: 'center' }}>Qty</Text>
              </View>
              <View style={[styles.cellBase, styles.colUom]}>
                <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5, textAlign: 'center' }}>UOM</Text>
              </View>
              <View style={[styles.cellBase, styles.colRate]}>
                <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5, textAlign: 'right' }}>Unit Rate</Text>
              </View>
              <View style={[styles.cellBase, styles.colTaxable]}>
                <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5, textAlign: 'right' }}>Taxable Val</Text>
              </View>
              <View style={[styles.cellBase, styles.colCgst]}>
                <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5, textAlign: 'right' }}>CGST</Text>
              </View>
              <View style={[styles.cellBase, styles.colSgst]}>
                <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5, textAlign: 'right' }}>SGST</Text>
              </View>
              <View style={[styles.cellBase, styles.colTotal]}>
                <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5, textAlign: 'right' }}>Total</Text>
              </View>
            </View>

            {/* Item Rows: wrap={false} prevents rows from being sliced across page breaks */}
            {items.map((item, index) => (
              <View key={item.id || index} style={styles.tableRow} wrap={false}>
                <View style={[styles.cellBase, styles.rowCell, styles.colNo]}>
                  <Text style={{ fontSize: 9.5, textAlign: 'center', lineHeight: 1.15 }}>{index + 1}</Text>
                </View>
                <View style={[styles.cellBase, styles.rowCell, styles.colDesc]}>
                  <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5, lineHeight: 1.15 }}>{item.item_name}</Text>
                </View>
                <View style={[styles.cellBase, styles.rowCell, styles.colHsn, { alignItems: 'flex-start', paddingLeft: 4 }]}>
                  <Text style={{ fontSize: 9.5, textAlign: 'left', lineHeight: 1.15 }}>{item.hsn_code || '-'}</Text>
                </View>
                <View style={[styles.cellBase, styles.rowCell, styles.colQty]}>
                  <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5, textAlign: 'center', lineHeight: 1.15 }}>{item.qty}</Text>
                </View>
                <View style={[styles.cellBase, styles.rowCell, styles.colUom]}>
                  <Text style={{ fontSize: 9.5, textAlign: 'center', lineHeight: 1.15 }}>{item.uom || 'PCS'}</Text>
                </View>
                <View style={[styles.cellBase, styles.rowCell, styles.colRate]}>
                  <Text style={{ fontSize: 9.5, textAlign: 'right', lineHeight: 1.15 }}>{formatNum(item.unit_rate)}</Text>
                </View>
                <View style={[styles.cellBase, styles.rowCell, styles.colTaxable]}>
                  <Text style={{ fontSize: 9.5, textAlign: 'right', lineHeight: 1.15 }}>{formatNum(item.taxable_value)}</Text>
                </View>
                <View style={[styles.cellBase, styles.rowCell, styles.colCgst]}>
                  <Text style={{ fontSize: 9.5, textAlign: 'right', lineHeight: 1.15 }}>{formatNum(item.cgst_amount)}</Text>
                  <Text style={{ fontSize: 8, color: '#4B5563', textAlign: 'right', lineHeight: 1.1 }}>({item.cgst_rate}%)</Text>
                </View>
                <View style={[styles.cellBase, styles.rowCell, styles.colSgst]}>
                  <Text style={{ fontSize: 9.5, textAlign: 'right', lineHeight: 1.15 }}>{formatNum(item.sgst_amount)}</Text>
                  <Text style={{ fontSize: 8, color: '#4B5563', textAlign: 'right', lineHeight: 1.1 }}>({item.sgst_rate}%)</Text>
                </View>
                <View style={[styles.cellBase, styles.rowCell, styles.colTotal]}>
                  <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5, textAlign: 'right', lineHeight: 1.15 }}>{formatNum(item.total)}</Text>
                </View>
              </View>
            ))}

            {/* Table Totals Row */}
            <View style={styles.tableTotalRow} wrap={false}>
              <View style={[styles.cellBase, styles.colNo, { borderRightWidth: 0 }]} />
              <View style={[styles.cellBase, styles.colDesc, { alignItems: 'center' }]}>
                <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5 }}>TOTAL</Text>
              </View>
              <View style={[styles.cellBase, styles.colHsn]} />
              <View style={[styles.cellBase, styles.colQty]}>
                <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5, textAlign: 'center' }}>{totalQty}</Text>
              </View>
              <View style={[styles.cellBase, styles.colUom]} />
              <View style={[styles.cellBase, styles.colRate]} />
              <View style={[styles.cellBase, styles.colTaxable]}>
                <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5, textAlign: 'right' }}>{formatNum(invoice?.taxable_value)}</Text>
              </View>
              <View style={[styles.cellBase, styles.colCgst]}>
                <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5, textAlign: 'right' }}>{formatNum(invoice?.total_cgst)}</Text>
              </View>
              <View style={[styles.cellBase, styles.colSgst]}>
                <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5, textAlign: 'right' }}>{formatNum(invoice?.total_sgst)}</Text>
              </View>
              <View style={[styles.cellBase, styles.colTotal]}>
                <Text style={{ fontFamily: 'Helvetica-Bold', fontSize: 9.5, textAlign: 'right' }}>{formatNum(unroundedTotal)}</Text>
              </View>
            </View>
          </View>

          {/* 6. Footer Section: Amount in Words, Bank Details, and Signatory */}
          <View style={styles.bottomSection} wrap={false}>
            {/* Left Column */}
            <View style={styles.bottomLeft}>
              <View>
                <View style={styles.wordsContainer}>
                  <Text style={styles.wordsBox}>
                    {numberToWordsINR(invoice?.grand_total)}
                  </Text>
                </View>

                {/* Bank Details from Settings */}
                <View style={styles.bankBox}>
                  <Text style={styles.bankHeader}>Bank Details</Text>
                  <View style={styles.bankRow}>
                    <Text style={styles.bankLabel}>Bank Name:</Text>
                    <Text style={styles.bankValue}>
                      {businessSettings?.bank_name || 'Punjab National Bank'}
                    </Text>
                  </View>
                  <View style={styles.bankRow}>
                    <Text style={styles.bankLabel}>Branch:</Text>
                    <Text style={styles.bankValue}>
                      {businessSettings?.bank_branch || 'Wandoor Branch'}
                    </Text>
                  </View>
                  <View style={styles.bankRow}>
                    <Text style={styles.bankLabel}>Account No:</Text>
                    <Text style={styles.bankValue}>
                      {businessSettings?.account_number || '4363008700003408'}
                    </Text>
                  </View>
                  <View style={styles.bankRow}>
                    <Text style={styles.bankLabel}>IFSC Code:</Text>
                    <Text style={styles.bankValue}>
                      {businessSettings?.ifsc_code || 'PUNB0436300'}
                    </Text>
                  </View>
                </View>
              </View>

              <Text style={styles.declarationText}>
                I declare that the particular given above are true and correct.
              </Text>
            </View>

            {/* Right Column: Breakdown & Company Signatory */}
            <View style={styles.bottomRight}>
              <View style={styles.summaryTable}>
                <View style={{ height: 10, borderBottomWidth: 1, borderColor: '#000000' }} />
                <View style={styles.summaryRow}>
                  <View style={styles.summaryLabelCell}>
                    <Text>TCS</Text>
                  </View>
                  <View style={styles.summaryValueCell}>
                    <Text>{invoice?.tcs ?? 0}</Text>
                  </View>
                </View>
                <View style={styles.summaryRow}>
                  <View style={styles.summaryLabelCell}>
                    <Text>Round Off</Text>
                  </View>
                  <View style={styles.summaryValueCell}>
                    <Text>{formatNum(signedRoundOff)}</Text>
                  </View>
                </View>
                <View style={styles.grandTotalRow}>
                  <View style={styles.summaryLabelCell}>
                    <Text>Total</Text>
                  </View>
                  <View style={styles.summaryValueCell}>
                    <Text>{formatNum(invoice?.grand_total)}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.signatoryContainer}>
                <Text style={styles.signatoryCompany}>
                  {businessSettings?.business_name || 'WANDOOR PAPER MART'}
                </Text>
                <Text style={styles.signatoryLabel}>Authorised Signatory</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Dynamic Page Numbering & Continuation in Footer */}
        <View style={styles.pageFooter} fixed>
          <Text>{businessSettings?.business_name || 'Wandoor Paper Mart'} - Tax Invoice</Text>
          <Text
            style={{ fontFamily: 'Helvetica-Bold', fontSize: 10, color: '#000000' }}
            render={({ pageNumber, totalPages }) =>
              pageNumber < totalPages ? `Continue to page number ${pageNumber + 1}` : ''
            }
          />
          <Text render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
}
