import { AlignLeftOutlined } from '@ant-design/icons';
import { json } from '@codemirror/lang-json';
import CodeMirror from '@uiw/react-codemirror';
import { App as AntdApp, Button, Space } from 'antd';
import { formatJsonText } from '@/shared/utils/json-format';
import { useMemo } from 'react';

type JsonCodeFieldProps = {
  value?: string;
  onChange?: (value: string) => void;
  minHeight?: number;
  readOnly?: boolean;
};

export function JsonCodeField({
  value = '',
  onChange,
  minHeight = 360,
  readOnly = false,
}: JsonCodeFieldProps) {
  const { message } = AntdApp.useApp();
  const extensions = useMemo(() => [json()], []);

  const onFormat = () => {
    const trimmed = value.trim();
    if (!trimmed) {
      onChange?.('');
      return;
    }
    try {
      onChange?.(formatJsonText(trimmed));
      message.success('JSON diformat');
    } catch {
      message.error('JSON tidak valid, belum bisa diformat');
    }
  };

  return (
    <Space direction="vertical" size={8} style={{ width: '100%' }}>
      {!readOnly ? (
        <Button
          type="default"
          size="small"
          icon={<AlignLeftOutlined />}
          onClick={onFormat}
        >
          Format JSON
        </Button>
      ) : null}
      <div
        style={{
          border: '1px solid #d9d9d9',
          borderRadius: 6,
          overflow: 'hidden',
        }}
      >
        <CodeMirror
          value={value}
          height={`${minHeight}px`}
          extensions={extensions}
          editable={!readOnly}
          basicSetup={{
            lineNumbers: true,
            foldGutter: true,
            highlightActiveLine: !readOnly,
            bracketMatching: true,
            autocompletion: false,
          }}
          onChange={(next) => onChange?.(next)}
        />
      </div>
    </Space>
  );
}