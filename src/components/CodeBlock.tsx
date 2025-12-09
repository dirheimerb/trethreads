import { ReactNode } from 'react'

interface CodeBlockProps {
  children?: ReactNode
  className?: string
}

export default function CodeBlock({ children, className }: CodeBlockProps) {
  const match = /language-(\w+)/.exec(className || '')
  const language = match ? match[1] : 'plaintext'
  
  // Simple syntax highlighting for common patterns
  const highlightCode = (code: string) => {
    if (!code || typeof code !== 'string') return code
    
    // Language-specific highlighting
    if (['javascript', 'js', 'jsx', 'typescript', 'ts', 'tsx'].includes(language)) {
      return code
        // Keywords
        .replace(/\b(const|let|var|function|return|if|else|for|while|class|extends|import|export|default|from|async|await|try|catch|throw|new|typeof|instanceof)\b/g, '<span class="code-keyword">$1</span>')
        // Strings
        .replace(/(["'`])(?:(?=(\\?))\2.)*?\1/g, '<span class="code-string">$&</span>')
        // Comments
        .replace(/(\/\/.*$)/gm, '<span class="code-comment">$1</span>')
        .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="code-comment">$1</span>')
        // Numbers
        .replace(/\b(\d+)\b/g, '<span class="code-number">$1</span>')
    }
    
    if (['python', 'py'].includes(language)) {
      return code
        .replace(/\b(def|class|import|from|return|if|else|elif|for|while|try|except|finally|with|as|pass|break|continue|lambda|global|nonlocal|assert|yield|raise|del|and|or|not|in|is|True|False|None)\b/g, '<span class="code-keyword">$1</span>')
        .replace(/(["'])(?:(?=(\\?))\2.)*?\1/g, '<span class="code-string">$&</span>')
        .replace(/(#.*$)/gm, '<span class="code-comment">$1</span>')
        .replace(/\b(\d+)\b/g, '<span class="code-number">$1</span>')
    }
    
    if (['bash', 'sh', 'shell'].includes(language)) {
      return code
        .replace(/\b(echo|cd|ls|mkdir|rm|cp|mv|cat|grep|sed|awk|chmod|chown|sudo|apt|yum|npm|yarn|pnpm|git|docker|curl|wget)\b/g, '<span class="code-keyword">$1</span>')
        .replace(/(["'])(?:(?=(\\?))\2.)*?\1/g, '<span class="code-string">$&</span>')
        .replace(/(#.*$)/gm, '<span class="code-comment">$1</span>')
        .replace(/(\$\w+)/g, '<span class="code-variable">$1</span>')
    }
    
    return code
  }
  
  if (!children || typeof children !== 'string') {
    return <code className={className}>{children}</code>
  }
  
  // For inline code
  if (!className) {
    return <code>{children}</code>
  }
  
  // For code blocks
  const highlightedCode = highlightCode(children)
  
  return (
    <pre className="code-block">
      <div className="code-header">
        <span className="code-language">{language}</span>
      </div>
      <code 
        className={className}
        dangerouslySetInnerHTML={{ __html: highlightedCode }}
      />
    </pre>
  )
}