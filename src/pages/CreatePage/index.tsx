import { Button, Form, Input, theme } from 'antd';
import { Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ContentPanel } from '@/components/ContentPanel';
import { PageLayout } from '@/components/PageLayout';
import { PageSectionHeader } from '@/components/PageSectionHeader';
import { useCreateWish } from '@/hooks/useCreateWish';
import type { WishCardFormValues } from '@/types/wishCard';
import { getCreatePageStyles } from './styles';

export const CreatePage = () => {
  const { token } = theme.useToken();
  const styles = getCreatePageStyles(token);
  const { t } = useTranslation();
  const [form] = Form.useForm<WishCardFormValues>();
  const { createWish } = useCreateWish();

  return (
    <PageLayout activeNav="create" dotted>
      <ContentPanel>
        <PageSectionHeader titleKey="create.title" subtitleKey="create.subtitle" />

        <Form
          form={form}
          layout="vertical"
          requiredMark={false}
          onFinish={createWish}
          style={styles.form}
        >
          <Form.Item
            label={t('create.fromLabel')}
            name="fromName"
            rules={[{ required: true, message: t('create.validation.fromRequired') }]}
          >
            <Input placeholder={t('create.fromPlaceholder')} />
          </Form.Item>

          <Form.Item
            label={t('create.toLabel')}
            name="toName"
            rules={[{ required: true, message: t('create.validation.toRequired') }]}
          >
            <Input placeholder={t('create.toPlaceholder')} />
          </Form.Item>

          <Form.Item
            label={t('create.messageLabel')}
            name="message"
            rules={[{ required: true, message: t('create.validation.messageRequired') }]}
          >
            <Input.TextArea
              placeholder={t('create.messagePlaceholder')}
              rows={5}
              style={styles.textarea}
            />
          </Form.Item>

          <Form.Item style={styles.submitItem}>
            <Button type="primary" htmlType="submit" size="large" block shape="round">
              <span style={styles.submitContent}>
                <Sparkles size={18} />
                {t('create.submit')}
              </span>
            </Button>
          </Form.Item>
        </Form>
      </ContentPanel>
    </PageLayout>
  );
};
