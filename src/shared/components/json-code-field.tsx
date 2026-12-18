import { AlignLeftOutlined, ExpandOutlined } from '@ant-design/icons';
import { json, jsonParseLinter } from '@codemirror/lang-json';
import { linter, lintGutter } from '@codemirror/lint';
import CodeMirror from '@uiw/react-codemirror';
import { App as AntdApp, Alert, Button, Modal, Space, Typography } from 'antd';
import {
  formatJsonSyntaxError,
  formatJsonText,
  getJsonSyntaxError,
} from '@/shared/utils/json-format';
import { useCallback, useMemo, useState } from 'react';

type JsonCodeFieldProps = {
  value?: string;
  onChange?: (value: string) => void;
  minHeight?: number;
  readOnly?: boolean;
  /** Judul modal layar penuh. */
  fullscreenTitle?: string;
};

const cmBasicSetup = {
  lineNumbers: true,
  foldGutter: true,
  bracketMatching: true,
  autocompletion: false,
};

function JsonCodeMirror({
  value,
  height,
  extensions,
  readOnly,
  invalid,
  onChange,
}: {
  value: string;
  height: string;
  extensions: NonNullable<Parameters<typeof CodeMirror>[0]['extensions']>;
  readOnly: boolean;
  invalid: boolean;
  onChange?: (value: string) => void;
}) {
  return (
    <div
      style={{
        border: `1px solid ${invalid ? '#ff4d4f' : '#d9d9d9'}`,
        borderRadius: 6,
        overflow: 'hidden',
        height: height.endsWith('px') ? height : '100%',
        minHeight: height.endsWith('%') || height.includes('calc') ? height : undefined,
      }}
    >
      <CodeMirror
        value={value}
        height={height}
        extensions={extensions}
        editable={!readOnly}
        basicSetup={{
          ...cmBasicSetup,
          highlightActiveLine: !readOnly,
        }}
        onChange={(next) => onChange?.(next)}
      />
    </div>
  );
}

export function JsonCodeField({
  value = '',
  onChange,
  minHeight = 360,
  readOnly = false,
  fullscreenTitle = 'Editor JSON',
}: JsonCodeFieldProps) {
  const { message } = AntdApp.useApp();
  const syntaxError = useMemo(
    () => getJsonSyntaxError(value, { allowEmpty: false }),
    [value],
  );
  const invalid = syntaxError !== null;

  const extensions = useMemo(() => {
    if (readOnly) return [json()];
    return [json(), linter(jsonParseLinter()), lintGutter()];
  }, [readOnly]);

  const [fullscreenOpen, setFullscreenOpen] = useState(false);

  const onFormat = useCallback(() => {
    if (syntaxError) {
      message.error(formatJsonSyntaxError(syntaxError));
      return;
    }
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
  }, [message, onChange, syntaxError, value]);

  const errorPanel =
    syntaxError && !readOnly ? (
      <Alert
        type="error"
        showIcon
        message="Syntax error JSON"
        description={
          <Typography.Text code style={{ whiteSpace: 'pre-wrap', fontSize: 12 }}>
            {formatJsonSyntaxError(syntaxError)}
          </Typography.Text>
        }
      />
    ) : null;

  const toolbar = (showFullscreen: boolean) => (
    <Space wrap size={8}>
      {!readOnly ? (
        <Button
          type="default"
          size="small"
          icon={<AlignLeftOutlined />}
          onClick={onFormat}
          disabled={invalid && value.trim().length > 0}
        >
          Format JSON
        </Button>
      ) : null}
      {showFullscreen ? (
        <Button
          type="default"
          size="small"
          icon={<ExpandOutlined />}
          onClick={() => setFullscreenOpen(true)}
        >
          Layar penuh
        </Button>
      ) : null}
    </Space>
  );

  const fullscreenBodyHeight = 'calc(100vh - 180px)';

  return (
    <>
      <Space direction="vertical" size={8} style={{ width: '100%' }}>
        {toolbar(true)}
        <JsonCodeMirror
          value={value}
          height={`${minHeight}px`}
          extensions={extensions}
          readOnly={readOnly}
          invalid={invalid}
          onChange={onChange}
        />
        {errorPanel}
      </Space>

      <Modal
        open={fullscreenOpen}
        title={fullscreenTitle}
        onCancel={() => setFullscreenOpen(false)}
        width="100%"
        style={{ top: 12, maxWidth: 'calc(100vw - 24px)', paddingBottom: 0 }}
        styles={{
          body: {
            padding: 12,
            overflow: 'hidden',
          },
        }}
        footer={
          <Space>
            {!readOnly ? (
              <Button icon={<AlignLeftOutlined />} onClick={onFormat}>
                Format JSON
              </Button>
            ) : null}
            <Button type="primary" onClick={() => setFullscreenOpen(false)}>
              Selesai
            </Button>
          </Space>
        }
        destroyOnClose={false}
      >
        <Space direction="vertical" size={8} style={{ width: '100%' }}>
          <JsonCodeMirror
            value={value}
            height={fullscreenBodyHeight}
            extensions={extensions}
            readOnly={readOnly}
            invalid={invalid}
            onChange={onChange}
          />
          {errorPanel}
        </Space>
      </Modal>
    </>
  );
}