import { PageHeader } from "@/components/PageHeader";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { CTASection } from "@/components/CTASection";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema, articleSchema } from "@/lib/jsonld";
import { createMetadata } from "@/lib/metadata";
import { blogPosts, formatDate } from "@/lib/blog";
import Link from "next/link";
import { Clock, ArrowLeft } from "lucide-react";

const post = blogPosts.find((p) => p.slug === "mitutoyo-crysta-apex-v544-cmm")!;

export const metadata = createMetadata({
  title: post.title,
  description: post.description,
  path: `/blog/${post.slug}`,
});

export default function CmmArticle() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: post.title,
          description: post.description,
          path: `/blog/${post.slug}`,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: post.title, href: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd
        data={articleSchema({
          title: post.title,
          description: post.description,
          path: `/blog/${post.slug}`,
          date: post.date,
          image: post.image,
        })}
      />

      <PageHeader title={post.title} />
      <BreadcrumbNav
        items={[
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />

      <main className="py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-8">
            <span>{formatDate(post.date)}</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span className="bg-[#17135F]/10 text-[#17135F] px-3 py-0.5 rounded font-medium">
              {post.category}
            </span>
          </div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-[#17135F] rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">TT</span>
            </div>
            <div>
              <div className="text-sm font-medium text-gray-900">Tru-Tech Precision</div>
              <div className="text-xs text-gray-500">Engineering Team</div>
            </div>
          </div>

          <article className="prose prose-lg max-w-none">
            <figure className="mt-0 mb-8">
              <img
                src={post.image}
                alt="Mitutoyo Crysta-Apex V CNC coordinate measuring machine with a scanning probe measuring a machined part"
                className="w-full h-64 object-cover rounded-lg my-0"
              />
              <figcaption className="text-xs text-gray-500 mt-2">Image courtesy of Mitutoyo</figcaption>
            </figure>

            <p>
              In precision machining, a part is only as good as your ability to prove it. A
              5-axis machine can cut a feature to within a few ten-thousandths of an inch, but if
              you cannot measure that feature with confidence, you cannot ship it with confidence.
              That is why our latest investment is not on the shop floor but in the quality lab:
              a Mitutoyo Crysta-Apex V 544 CNC coordinate measuring machine.
            </p>
            <p>
              This article explains what the machine does, why it matters for tight-tolerance
              work, and what it changes for our customers.
            </p>

            <h2>What Is the Crysta-Apex V 544?</h2>
            <p>
              A coordinate measuring machine (CMM) uses a precision probe to record points on a
              part in three dimensions, then compares the measured geometry to the drawing or CAD
              model. The Crysta-Apex V is Mitutoyo&apos;s CNC bridge-type CMM series, and the
              &ldquo;544&rdquo; designates a measuring range of 500 × 400 × 400 mm (about
              20&Prime; × 16&Prime; × 16&Prime;), which covers the large majority of the parts we
              machine.
            </p>
            <ul>
              <li>
                <strong>High accuracy:</strong> rated length-measurement error starting at
                1.7&nbsp;µm, less than one ten-thousandth of an inch.
              </li>
              <li>
                <strong>Temperature compensation:</strong> built-in compensation keeps results
                reliable through normal changes in shop temperature.
              </li>
              <li>
                <strong>CNC operation:</strong> inspection routines are programmed in
                Mitutoyo&apos;s MCOSMOS software, directly from the customer&apos;s CAD model,
                and run automatically.
              </li>
            </ul>

            <h2>Why It Matters</h2>

            <h3>Tight Tolerances Need Better Measurement</h3>
            <p>
              A common rule of thumb is that a measurement system should be about ten times more
              accurate than the tolerance it is checking. When a drawing calls for
              ±0.0005&Prime;, micrometers and height gauges run out of margin. The CMM restores
              that margin, so an accept or reject decision is based on data, not judgment.
            </p>

            <h3>GD&amp;T Is Verified, Not Inferred</h3>
            <p>
              True position, profile of a surface, flatness, perpendicularity, and runout relative
              to datums are difficult or impossible to check properly with manual methods. The CMM
              establishes the datum reference frame exactly as the drawing defines it and reports
              every feature against it.
            </p>

            <h3>Faster First Article Inspections</h3>
            <p>
              An AS9102 First Article Inspection on a complex part can involve hundreds of
              characteristics. With a programmed routine, the CMM measures them in a single setup
              and produces a report that feeds directly into the FAI package. That shortens the
              time between the first part off the machine and production approval.
            </p>

            <h3>Repeatable Results, Every Shift</h3>
            <p>
              A CNC routine measures the fiftieth part exactly the way it measured the first,
              regardless of who is running it. That consistency removes operator-to-operator
              variation from the data and makes lot-to-lot comparisons meaningful.
            </p>

            <h3>Faster Feedback to the Shop Floor</h3>
            <p>
              When inspection happens in-house and quickly, measurement data gets back to the
              machine while the job is still running. Tool offsets are corrected before a trend
              becomes a non-conformance, which means less scrap and fewer surprises at final
              inspection.
            </p>

            <h3>Inspection Is No Longer the Bottleneck</h3>
            <p>
              While the CMM runs a program unattended, our inspectors are free for in-process
              checks and documentation. For{" "}
              <Link href="/services/aog-speed-shop" className="text-[#17135F] font-semibold hover:underline">
                AOG and rush work
              </Link>
              , that time matters.
            </p>

            <h2>What This Means for Our Customers</h2>
            <ul>
              <li>Dimensional reports with measured values, not just a pass/fail sign-off</li>
              <li>Faster turnaround on first articles and new part numbers</li>
              <li>
                Confidence on complex 5-axis parts, where features sit at compound angles to
                their datums
              </li>
              <li>
                Measurements traceable to national standards through calibration, as our AS9100
                Rev D and ISO 9001:2015 quality management system requires
              </li>
              <li>Stronger reverse-engineering capability for legacy parts without drawings</li>
            </ul>

            <h2>Part of a Larger Commitment</h2>
            <p>
              Machines that cut metal get most of the attention, but quality equipment is what
              lets us stand behind the result. The Crysta-Apex V 544 is an investment in the part
              of our process that customers in aerospace, nuclear, space, and marine depend on
              most: proof that every part meets the drawing.
            </p>
            <p>
              Have a part with demanding tolerances, or a first article that needs to move
              quickly?{" "}
              <Link href="/contact" className="text-[#17135F] font-semibold hover:underline">
                Get in touch
              </Link>{" "}
              to discuss your next project.
            </p>
          </article>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Related Articles</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {blogPosts
                .filter((p) => p.slug !== post.slug)
                .map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="text-sm font-semibold text-gray-900">{p.title}</div>
                    <div className="text-xs text-gray-500 mt-1">{p.readTime}</div>
                  </Link>
                ))}
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[#17135F] font-semibold hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </div>
        </div>
      </main>

      <CTASection />
    </>
  );
}
