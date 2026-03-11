import React, {forwardRef} from 'react';
import {Form, Upload, Input} from 'antd';
import {InboxOutlined} from '@ant-design/icons';

export const PostForm = forwardRef((props, formRef) => {
    const formItemLayout = {
        labelCol: { Span: 6 },
        wrapperCol: { Span: 14 },
    };
    const normFile = (e) => (Array.isArray(e) ? e : e?.fileList);
    return (
    <Form name="validate_other" {...formItemLayout} ref={formRef}>
        <Form.Item 
            name="description" 
            label="Message" 
            rules={[
                { 
                    required: true,
                    message: 'please input your message!'
                },
            ]}
        >
            <Input />
        </Form.Item>
        <Form.Item label="Dragger">
            <Form.Item 
                name="uploadPost"
                valuePropName="fileList"
                getValueFromEvent={normFile}
                noStyle
                rules={[
                    {
                        required: true,
                        message: "please input your message"
                    },
                ]}
            >
                <Upload.Dragger name="files" beforeUpload={()=>false}>
                    <p>
                        <InboxOutlined />
                    </p>
                    <p>Click or drag file to this area to upload</p>
                </Upload.Dragger>
            </Form.Item>
        </Form.Item>
    </Form>
    );
});