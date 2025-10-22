// ボタンがクリックされたときの処理
document.getElementById('secret-button').addEventListener('click', async () => {
    const displayArea = document.getElementById('message-area');
    displayArea.textContent = 'サーバーから取得中...';
  
    try {
      // Vercelのサーバーレス関数(/api/secret)を呼び出す
      const response = await fetch('/api/secret');
      
      if (!response.ok) {
          throw new Error(`サーバーエラー: ${response.status}`);
      }
  
      const data = await response.json();
      
      // サーバーから返ってきたメッセージを表示
      displayArea.textContent = data.message;
  
    } catch (error) {
      console.error('エラー:', error);
      displayArea.textContent = 'エラーが発生しました。';
    }
  });