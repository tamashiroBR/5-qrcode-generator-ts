import QRCode from 'qrcode';
import * as fs from 'fs';
import * as path from 'path';
import * as readline from 'readline';

interface GeneratorOptions {
  text: string;
  filename: string;
  size?: number;
  errorCorrection?: 'L' | 'M' | 'Q' | 'H';
}

class QRCodeGenerator {
  private rl: readline.Interface;

  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }

  private question(query: string): Promise<string> {
    return new Promise((resolve) => {
      this.rl.question(query, resolve);
    });
  }

  async generateQRCode(options: GeneratorOptions): Promise<void> {
    try {
      const size = options.size || 300;
      const errorCorrection = options.errorCorrection || 'M';

      console.log(`\n📱 Gerando QR Code...`);
      console.log(`   Texto: ${options.text}`);
      console.log(`   Tamanho: ${size}x${size}px`);
      console.log(`   Correção de erro: ${errorCorrection}`);

      const filepath = path.join(process.cwd(), options.filename);

      await QRCode.toFile(filepath, options.text, {
        width: size,
        margin: 2,
        errorCorrectionLevel: errorCorrection,
        type: 'png',
      });

      const stats = fs.statSync(filepath);
      console.log(`✓ QR Code gerado com sucesso!`);
      console.log(`📁 Arquivo: ${filepath}`);
      console.log(`📦 Tamanho: ${(stats.size / 1024).toFixed(1)} KB`);
    } catch (error) {
      console.error(`✗ Erro ao gerar QR Code:`, error);
    }
  }

  async generateBatch(items: Array<{ text: string; filename: string }>): Promise<void> {
    console.log(`\n📱 Gerando ${items.length} QR Codes em lote...`);

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      try {
        const filepath = path.join(process.cwd(), item.filename);
        await QRCode.toFile(filepath, item.text, {
          width: 300,
          margin: 2,
          errorCorrectionLevel: 'M',
          type: 'png',
        });
        console.log(`✓ [${i + 1}/${items.length}] ${item.filename}`);
      } catch (error) {
        console.error(`✗ [${i + 1}/${items.length}] Erro: ${error}`);
      }
    }

    console.log(`\n✓ Lote concluído! ${items.length} arquivos gerados.`);
  }

  async interactive(): Promise<void> {
    console.log('\n' + '='.repeat(50));
    console.log('🔲 GERADOR DE QR CODE');
    console.log('='.repeat(50));

    let continueLoop = true;

    while (continueLoop) {
      console.log('\nOpções:');
      console.log('1. Gerar um QR Code');
      console.log('2. Gerar múltiplos QR Codes');
      console.log('3. Sair');

      const choice = await this.question('\nEscolha uma opção (1-3): ');

      switch (choice.trim()) {
        case '1':
          await this.generateSingle();
          break;
        case '2':
          await this.generateMultiple();
          break;
        case '3':
          console.log('Até logo!');
          continueLoop = false;
          break;
        default:
          console.log('✗ Opção inválida!');
      }
    }

    this.rl.close();
  }

  private async generateSingle(): Promise<void> {
    const text = await this.question('\nDigite o texto/URL para o QR Code: ');
    const filename = await this.question('Nome do arquivo (ex: qrcode.png): ');
    const sizeStr = await this.question('Tamanho em pixels (padrão 300): ');
    const size = sizeStr ? parseInt(sizeStr) : 300;

    if (!text.trim()) {
      console.log('✗ Texto não pode estar vazio!');
      return;
    }

    if (!filename.trim()) {
      console.log('✗ Nome do arquivo não pode estar vazio!');
      return;
    }

    await this.generateQRCode({
      text: text.trim(),
      filename: filename.trim(),
      size,
    });
  }

  private async generateMultiple(): Promise<void> {
    const countStr = await this.question('\nQuantos QR Codes deseja gerar? ');
    const count = parseInt(countStr);

    if (isNaN(count) || count <= 0) {
      console.log('✗ Quantidade inválida!');
      return;
    }

    const items: Array<{ text: string; filename: string }> = [];

    for (let i = 0; i < count; i++) {
      const text = await this.question(`\n[${i + 1}/${count}] Digite o texto/URL: `);
      const filename = await this.question(`[${i + 1}/${count}] Nome do arquivo: `);

      if (text.trim() && filename.trim()) {
        items.push({
          text: text.trim(),
          filename: filename.trim(),
        });
      }
    }

    if (items.length > 0) {
      await this.generateBatch(items);
    }
  }
}

async function main(): Promise<void> {
  const generator = new QRCodeGenerator();

  // Se argumentos foram passados via CLI
  if (process.argv.length > 2) {
    const text = process.argv[2];
    const filename = process.argv[3] || 'qrcode.png';
    await generator.generateQRCode({ text, filename });
  } else {
    // Modo interativo
    await generator.interactive();
  }
}

main().catch(console.error);
