
import { NextResponse } from 'next/server';

function escapeXML(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://hafizmuhammadrizwan.tech'
  ).replace(/\/$/, '');

  const images = [
    {
      loc: '/images/hafiz-muhammad-rizwan-devops-engineer.png',
      title: 'Hafiz Muhammad Rizwan - AWS DevOps and Cloud Engineer',
      caption: 'Profile photo of Hafiz Muhammad Rizwan, Founding DevOps Engineer at Sevteq Solutions specializing in AWS, Terraform, and GitLab CI/CD',
    },
    {
      loc: '/images/hafiz-rizwan-aws-cloud-engineer-profile.jpg',
      title: 'Hafiz Muhammad Rizwan - DevOps Engineer specializing in AWS infrastructure',
      caption: 'About section photo of Hafiz Muhammad Rizwan, DevOps Engineer building secure cost-optimized cloud infrastructure',
    },
    {
      loc: '/images/cloud-hafiz-muhammad-rizwan.jpeg',
      title: 'AWS VPC Professional Networking Platform - GitLab CI/CD Pipeline',
      caption: 'AWS ECS Fargate serverless architecture with GitLab CI/CD pipeline built by Hafiz Muhammad Rizwan',
    },
    {
      loc: '/images/sentimental-analysis-Hafiz Muhammad Rizwan.png',
      title: 'Smart Product Analyzer - RoBERTa NLP Sentiment Analysis',
      caption: 'NLP project using fine-tuned RoBERTa transformer model for Amazon product review classification',
    },
    {
      loc: '/images/roomatchpk-Hafiz Muhammad Rizwan.png',
      title: 'Roomatch Pk - Student Accommodation Marketplace',
      caption: 'Cross-platform Flutter accommodation marketplace connecting students with verified hosts',
    },
    {
      loc: '/opengraph-image',
      title: 'Hafiz Muhammad Rizwan | AWS DevOps & Cloud Engineer',
      caption: 'DevOps Engineer specializing in AWS, Terraform, and CI/CD - Portfolio Website',
    },
  ];

  const imageEntries = images.map((img) => {
    const imageUrl = `${baseUrl}${img.loc
      .split('/')
      .map((part, index) => index === 0 ? part : encodeURIComponent(part))
      .join('/')}`;

    return `
      <image:image>
        <image:loc>${escapeXML(imageUrl)}</image:loc>
        <image:title>${escapeXML(img.title)}</image:title>
        <image:caption>${escapeXML(img.caption)}</image:caption>
      </image:image>`;
  }).join('');

  const imagesSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${escapeXML(baseUrl)}</loc>
    ${imageEntries}
  </url>
</urlset>`;

  return new NextResponse(imagesSitemap, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=3600',
    },
  });
}
