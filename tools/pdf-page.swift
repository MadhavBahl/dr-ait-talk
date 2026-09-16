// Renders one page of a PDF to PNG, so a generated PDF can be eyeballed.
//   swift tools/pdf-page.swift <in.pdf> <page#> <out.png>
import Foundation
import CoreGraphics
import ImageIO
import UniformTypeIdentifiers

let a = CommandLine.arguments
guard a.count >= 4, let doc = CGPDFDocument(URL(fileURLWithPath: a[1]) as CFURL),
      let n = Int(a[2]), let page = doc.page(at: n) else { print("bad input"); exit(1) }
let box = page.getBoxRect(.mediaBox)
print("pages: \(doc.numberOfPages)   page \(n) size: \(Int(box.width)) x \(Int(box.height)) pt")
let scale: CGFloat = 1.0
guard let ctx = CGContext(data: nil, width: Int(box.width*scale), height: Int(box.height*scale),
                          bitsPerComponent: 8, bytesPerRow: 0,
                          space: CGColorSpaceCreateDeviceRGB(),
                          bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue) else { exit(1) }
ctx.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1))
ctx.fill(CGRect(x: 0, y: 0, width: box.width*scale, height: box.height*scale))
ctx.scaleBy(x: scale, y: scale)
ctx.drawPDFPage(page)
guard let img = ctx.makeImage(),
      let dest = CGImageDestinationCreateWithURL(URL(fileURLWithPath: a[3]) as CFURL,
                                                 UTType.png.identifier as CFString, 1, nil) else { exit(1) }
CGImageDestinationAddImage(dest, img, nil)
CGImageDestinationFinalize(dest)
print("wrote \(a[3])")
