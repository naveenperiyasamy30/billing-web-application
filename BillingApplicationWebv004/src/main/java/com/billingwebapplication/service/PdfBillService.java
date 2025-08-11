package com.billingwebapplication.service;

import com.billingwebapplication.entity.Bill;
import com.billingwebapplication.entity.BillItem;
import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;

@Service
public class PdfBillService {

    public byte[] generateBillPdf(Bill bill) {
        try (ByteArrayOutputStream baos = new ByteArrayOutputStream()) {

            // Custom receipt size (80mm width like POS printer)
            Rectangle receiptSize = new Rectangle(226, 800); // width in points
            Document document = new Document(receiptSize, 10, 10, 10, 10);
            PdfWriter.getInstance(document, baos);

            document.open();
            

            // Shop details
            Font shopFont = FontFactory.getFont(FontFactory.COURIER, 10, Font.BOLD);
            Font normalFont = FontFactory.getFont(FontFactory.COURIER, 8, Font.NORMAL);
            Font boldFont = FontFactory.getFont(FontFactory.COURIER, 8, Font.BOLD);

            Paragraph shopName = new Paragraph("| Billing Web Application |", shopFont);
            shopName.setAlignment(Element.ALIGN_CENTER);
            document.add(shopName);

            Paragraph shopAddr = new Paragraph("GitHub:  github.com/naveenperiyasamy30", normalFont);
            shopAddr.setAlignment(Element.ALIGN_CENTER);
            document.add(shopAddr);

  
            Paragraph shopWeb = new Paragraph("LinkedIn: linkedin.com/in/naveen-periyasamy/", normalFont);
            shopWeb.setAlignment(Element.ALIGN_CENTER);
            document.add(shopWeb);

            document.add(new Paragraph(" ")); // space

            // Bill date and customer
            document.add(new Paragraph("Customer: " + bill.getCustomerName(), normalFont));
            document.add(new Paragraph("Phone   : " + bill.getCustomerPhone(), normalFont));
            document.add(new Paragraph("Date    : " + bill.getCreatedAt()
                    .format(DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm")), normalFont));
            document.add(new Paragraph(" "));

            document.add(new Paragraph("------------------------------------------", normalFont));
            
            // Items Table
            PdfPTable table = new PdfPTable(new float[]{1, 3, 1.5f, 1, 1.5f});
            table.setWidthPercentage(100);
            table.getDefaultCell().setBorder(Rectangle.NO_BORDER);

            // Headers
            String[] headers = {"No", "Item", "U.Price", "Qty", "Total"};
            for (String h : headers) {
                PdfPCell cell = new PdfPCell(new Phrase(h, boldFont));
                cell.setBorder(Rectangle.NO_BORDER);
                cell.setHorizontalAlignment(Element.ALIGN_LEFT);
                table.addCell(cell);
            }
            
            int itemNo = 1;
            for (BillItem item : bill.getItems()) {
                table.addCell(new Phrase(String.valueOf(itemNo++), normalFont));
                table.addCell(new Phrase(item.getProduct().getProductName(), normalFont));
                table.addCell(new Phrase(String.format("%.2f", item.getUnitPrice()), normalFont));
                table.addCell(new Phrase(String.valueOf(item.getQuantity()), normalFont));
                table.addCell(new Phrase(String.format("%.2f", item.getTotalPrice()), normalFont));
            }
            
            
            
            document.add(table);
            document.add(new Paragraph(" "));

            document.add(new Paragraph("------------------------------------------", normalFont));
            // Totals
            Paragraph total = new Paragraph("TOTAL   : " +
                    String.format("%.2f", bill.getTotalAmount()), boldFont);
            total.setAlignment(Element.ALIGN_RIGHT);
            document.add(total);

//            Paragraph savings = new Paragraph("YOUR SAVINGS TODAY  : 3.50", normalFont);
//            savings.setAlignment(Element.ALIGN_RIGHT);
//            document.add(savings);

            Paragraph given = new Paragraph("CASH GIVEN   : " +
                    String.format("%.2f", bill.getAmountGiven()), normalFont);
            given.setAlignment(Element.ALIGN_RIGHT);
            document.add(given);

            Paragraph change = new Paragraph("BALANCE   : " +
                    String.format("%.2f", bill.getBalanceReturned()), boldFont);
            change.setAlignment(Element.ALIGN_RIGHT);
            document.add(change);

            document.add(new Paragraph(" "));
            Paragraph thanks = new Paragraph("THANK YOU FOR SHOPPING!", boldFont);
            thanks.setAlignment(Element.ALIGN_CENTER);
            document.add(thanks);

            document.close();
            return baos.toByteArray();

        } catch (Exception e) {
            throw new RuntimeException("Error generating PDF", e);
        }
    }
}
