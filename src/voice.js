import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

function escapePs(s) {
  return s.replace(/"/g, '\\"').replace(/\$/g, '`$').replace(/`/g, '``');
}

export class VoiceIO {
  constructor(language = 'english') {
    this.language = language;
    this.rate = 0;
  }

  async speak(text) {
    const clean = text.replace(/[*#✅📋📝🔗🎯═─║│🎭🚀→➤»•◇▪▸⦿●◆❖▶]/g, '')
      .replace(/\n{2,}/g, '. ')
      .replace(/\n/g, '. ')
      .replace(/\s{2,}/g, ' ')
      .substring(0, 1000);

    const escaped = escapePs(clean);
    const cmd = `Add-Type -AssemblyName System.Speech; $s=New-Object System.Speech.Synthesis.SpeechSynthesizer; $s.Rate=${this.rate}; try { $s.Speak("${escaped}") } catch {}`;
    try {
      await execAsync(`powershell -NoProfile -NonInteractive -Command "${escapePs(cmd)}"`);
    } catch {
      // TTS silently fail
    }
  }

  async speakLine(text) {
    console.log(text);
    await this.speak(text);
  }

  async ask(question) {
    console.log(`\n${question}`);
    await this.speak(question);
    return this.listen();
  }

  async listen(timeoutMs = 10000) {
    try {
      const ps = `
        Add-Type -AssemblyName System.Speech
        $rec = New-Object System.Speech.Recognition.SpeechRecognitionEngine
        $gram = New-Object System.Speech.Recognition.DictationGrammar
        $rec.LoadGrammar($gram)
        $rec.SetInputToDefaultAudioDevice()
        $res = $null
        $rec.SpeechRecognized += {
          param($s, $e)
          $res = $e.Result.Text
        }
        $rec.RecognizeAsync()
        Start-Sleep -Milliseconds ${timeoutMs}
        $rec.RecognizeAsyncCancel()
        $rec.Dispose()
        if ($res) { Write-Output $res } else { Write-Output "" }
      `;
      const { stdout } = await execAsync(`powershell -NoProfile -NonInteractive -Command "${escapePs(ps)}"`, { timeout: timeoutMs + 5000 });
      const text = stdout.trim();
      if (text) {
        console.log(`  (heard: "${text}")`);
        return text;
      }
    } catch {}
    return '';
  }

  async waitForAnyKey(message = 'Press Enter to continue...') {
    const rl = (await import('readline/promises')).createInterface({ input: process.stdin, output: process.stdout });
    await rl.question(`\n${message}`);
    rl.close();
  }

  async dispose() {}
}

export const voice = new VoiceIO();
