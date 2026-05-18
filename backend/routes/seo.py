from fastapi import APIRouter, Response
from datetime import datetime

router = APIRouter()

# All site URLs
SITE_URLS = [
    {"loc": "https://sh-rein.de/", "priority": "1.0", "changefreq": "weekly"},
    {"loc": "https://sh-rein.de/leistungen", "priority": "0.9", "changefreq": "monthly"},
    {"loc": "https://sh-rein.de/reinigungstipps", "priority": "0.8", "changefreq": "weekly"},
    {"loc": "https://sh-rein.de/galerie", "priority": "0.8", "changefreq": "weekly"},
    {"loc": "https://sh-rein.de/kontakt", "priority": "0.9", "changefreq": "monthly"},
    {"loc": "https://sh-rein.de/reinigung-heide", "priority": "0.9", "changefreq": "monthly"},
    {"loc": "https://sh-rein.de/reinigung-buesum", "priority": "0.9", "changefreq": "monthly"},
    {"loc": "https://sh-rein.de/reinigung-toenning", "priority": "0.9", "changefreq": "monthly"},
    {"loc": "https://sh-rein.de/reinigung-sankt-peter-ording", "priority": "0.9", "changefreq": "monthly"},
    {"loc": "https://sh-rein.de/reinigung-wesselburen", "priority": "0.9", "changefreq": "monthly"},
    {"loc": "https://sh-rein.de/reinigung-meldorf", "priority": "0.9", "changefreq": "monthly"},
    {"loc": "https://sh-rein.de/reinigung-friedrichstadt", "priority": "0.9", "changefreq": "monthly"},
    {"loc": "https://sh-rein.de/reinigung-schleswig-holstein", "priority": "0.9", "changefreq": "monthly"},
    {"loc": "https://sh-rein.de/impressum", "priority": "0.3", "changefreq": "yearly"},
    {"loc": "https://sh-rein.de/datenschutz", "priority": "0.3", "changefreq": "yearly"},
]

@router.get("/sitemap.xml")
async def get_sitemap():
    """
    Dynamic sitemap.xml endpoint
    Returns XML sitemap with all site URLs
    """
    lastmod = datetime.now().strftime("%Y-%m-%d")
    
    xml_content = '<?xml version="1.0" encoding="UTF-8"?>\n'
    xml_content += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n'
    xml_content += '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'
    
    for url in SITE_URLS:
        xml_content += '  <url>\n'
        xml_content += f'    <loc>{url["loc"]}</loc>\n'
        xml_content += f'    <lastmod>{lastmod}</lastmod>\n'
        xml_content += f'    <changefreq>{url["changefreq"]}</changefreq>\n'
        xml_content += f'    <priority>{url["priority"]}</priority>\n'
        
        # Add logo image for homepage
        if url["loc"] == "https://sh-rein.de/":
            xml_content += '    <image:image>\n'
            xml_content += '      <image:loc>https://customer-assets.emergentagent.com/job_rein-sh-de/artifacts/ts19tpyp_snapedit_1745798583095.png</image:loc>\n'
            xml_content += '      <image:title>SH-REIN Logo</image:title>\n'
            xml_content += '    </image:image>\n'
        
        xml_content += '  </url>\n'
    
    xml_content += '</urlset>'
    
    return Response(content=xml_content, media_type="application/xml")


@router.get("/robots.txt")
async def get_robots():
    """
    Dynamic robots.txt endpoint
    Returns robots.txt with sitemap location
    """
    robots_content = """User-agent: *
Allow: /

# Sitemap location
Sitemap: https://sh-rein.de/sitemap.xml

# Disallow admin or private pages (if any in future)
# Disallow: /admin/

# Allow important directories
Allow: /leistungen
Allow: /reinigungstipps
Allow: /galerie
Allow: /kontakt
Allow: /impressum
Allow: /datenschutz
Allow: /reinigung-*
"""
    
    return Response(content=robots_content, media_type="text/plain")
