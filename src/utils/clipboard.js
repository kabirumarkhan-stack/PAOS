/**
 * Copies text to the system clipboard with a reliable fallback for non-HTTPS
 * local network / HTTP contexts (e.g., college Wi-Fi or LAN testing) as well as
 * HTTPS VS Code Port Forwarding tunnels.
 *
 * @param {string} text
 * @returns {Promise<boolean>}
 */
export async function copyTextToClipboard(text) {
  if (!text) return false;

  if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy execCommand fallback
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

/**
 * Formats a clean plain-text block containing the question title, problem statement,
 * run command, and full source code for quick sharing or notes.
 *
 * @param {{ questionLabel: string; title: string; problemStatement: string; filename: string; compileAndRun: string; code: string; dataFile?: { filename: string; content: string } }} item
 * @returns {string}
 */
export function formatProblemBundle(item) {
  const parts = [
    `${item.questionLabel} : ${item.title}`,
    `Problem: ${item.problemStatement}`,
    `File: ${item.filename}`,
    `Run:\n${item.compileAndRun}`,
    `Code:\n${item.code}`,
  ];
  if (item.dataFile) {
    parts.push(`Data File (${item.dataFile.filename}):\n${item.dataFile.content}`);
  }
  return parts.join('\n\n');
}
