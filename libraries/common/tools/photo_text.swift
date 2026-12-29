import Foundation
import Vision
import ImageIO
let a = CommandLine.arguments
let files = try! String(contentsOfFile: a[1], encoding: .utf8).split(separator: "\n").map(String.init)
for f in files { autoreleasepool {
  guard let s = CGImageSourceCreateWithURL(URL(fileURLWithPath: f) as CFURL, nil), let im = CGImageSourceCreateImageAtIndex(s, 0, nil) else { print("\(f)\tERR"); return }
  let r = VNRecognizeTextRequest(); r.recognitionLevel = .accurate; r.usesLanguageCorrection = false
  try? VNImageRequestHandler(cgImage: im, options: [:]).perform([r])
  let t = (r.results ?? []).compactMap { $0.topCandidates(1).first?.string }.joined(separator: " | ")
  print("\((f as NSString).lastPathComponent)\t\(t)")
} }
