import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMdx from "remark-mdx";
import { ChartDemo } from "./ChartDemo";

// Example markdown with embedded JSX/MDX
const markdown = `
# Sales Report

Here is a bar chart of quarterly sales:

<section></section>

We can also show a line chart:

<line />

*This is written in Markdown, but charts are React components!*
`;

function App() {
  return (
    <div className="">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMdx]}
        components={{
          section: () => <ChartDemo.BarChartExample />,
          line: () => <ChartDemo.LineChartExample />,
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}

export default App;
