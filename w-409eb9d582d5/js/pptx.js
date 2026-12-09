/* ObourPptx: client-side parents deck builder.
   Clones slide1 of assets/pptx/template.pptx per goal and fills the dotted
   fill-runs (الخدمة / المجال / الهدف / طريقة التطبيق). Design is preserved
   verbatim: fonts stay embedded, images and layout untouched. */
var ObourPptx = (function(){
  var TPL_URL = "assets/pptx/template.pptx";
  var RELS = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n' +
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout5.xml"/>' +
    '<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/image4.png"/>' +
    '</Relationships>';
  var CT_SLIDE = '<Override PartName="/ppt/slides/slide{N}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>';
  var PRES_REL = '<Relationship Id="rIdS{N}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide{N}.xml"/>';

  function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }
  // a run whose text is only dots / ellipsis / spaces
  var DOTRUN = /<a:r><a:rPr(?:(?!<\/a:rPr>).)*?<\/a:rPr><a:t>[.…\s]+<\/a:t><\/a:r>/g;

  function fillSlide(xml, g){
    var fields = [g.khidma, g.majal, g.hadaf];
    var fi = 0;
    var tatbiqRpr = null;
    // Walk dotted runs in document order: 1=الخدمة 2=المجال 3=الهدف, then the طريقة التطبيق line(s)
    xml = xml.replace(DOTRUN, function(run){
      if(fi < 3){
        var val = esc(fields[fi++] || "");
        return run.replace(/(<a:t>)[.…\s]+(<\/a:t>)/, "$1" + val + "$2");
      }
      // first طريقة التطبيق dotted run: mark with a sentinel, keep its run style; drop the rest
      if(!tatbiqRpr){
        tatbiqRpr = (run.match(/<a:rPr(?:(?!<\/a:rPr>).)*?<\/a:rPr>/) || [""])[0];
        return run.replace(/(<a:t>)[.…\s]+(<\/a:t>)/, "$1\u0001$2");
      }
      return "";
    });
    // Rebuild طريقة التطبيق lines: one right-aligned paragraph per line, cloned run style
    if(tatbiqRpr){
      var lines = (g.tatbiq || []).filter(function(l){ return String(l).trim() !== ""; });
      if(!lines.length) lines = [""];
      var paras = lines.map(function(l){
        return '<a:p><a:pPr algn="r"/><a:r>' + tatbiqRpr + '<a:t>' + esc(l) + '</a:t></a:r></a:p>';
      }).join("");
      // Replace the whole paragraph holding the sentinel
      xml = xml.replace(/<a:p>(?:(?!<\/a:p>)[\s\S])*?\u0001(?:(?!<\/a:p>)[\s\S])*?<\/a:p>/, paras);
    }
    return xml;
  }

  async function build(goals, filename){
    var buf = await (await fetch(TPL_URL)).arrayBuffer();
    var zip = await JSZip.loadAsync(buf);
    var slide1 = await zip.file("ppt/slides/slide1.xml").async("string");
    var n = goals.length, i;
    for(i = 0; i < n; i++){
      var k = i + 1;
      zip.file("ppt/slides/slide" + k + ".xml", fillSlide(slide1, goals[i]));
      zip.file("ppt/slides/_rels/slide" + k + ".xml.rels", RELS);
    }
    var ct = await zip.file("[Content_Types].xml").async("string");
    for(i = 2; i <= n; i++) ct = ct.replace("</Types>", CT_SLIDE.replace("{N}", i) + "</Types>");
    zip.file("[Content_Types].xml", ct);
    var pres = await zip.file("ppt/presentation.xml").async("string");
    var ids = "";
    for(i = 1; i <= n; i++) ids += '<p:sldId id="' + (256 + i) + '" r:id="rIdS' + i + '"/>';
    pres = pres.replace(/<p:sldIdLst>[\s\S]*?<\/p:sldIdLst>/, "<p:sldIdLst>" + ids + "</p:sldIdLst>");
    zip.file("ppt/presentation.xml", pres);
    var rels = await zip.file("ppt/_rels/presentation.xml.rels").async("string");
    rels = rels.replace(/<Relationship [^>]*slides\/slide1\.xml"\/>/, "");
    var add = "";
    for(i = 1; i <= n; i++) add += PRES_REL.split("{N}").join(i);
    rels = rels.replace("</Relationships>", add + "</Relationships>");
    zip.file("ppt/_rels/presentation.xml.rels", rels);
    var blob = await zip.generateAsync({ type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.presentationml.presentation" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); }, 5000);
  }
  return { build: build };
})();
