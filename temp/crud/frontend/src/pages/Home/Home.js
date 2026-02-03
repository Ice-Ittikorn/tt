import React from 'react'
import { Typography } from '@mui/material'
import Page from '../../containers/Page/Page'
import { useIntl } from 'react-intl'

const blockStyle = {
  backgroundColor: '#ffffff',
  padding: '24px',
  borderRadius: '12px',
  marginBottom: '32px', // เว้นระยะหน้าหลัง block
  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
}

const summaryStyle = {
  cursor: 'pointer',
  fontWeight: 'bold',
  fontSize: '1.25rem',
  outline: 'none',
}

const HomePage = () => {
  const intl = useIntl()

  return (
    <Page pageTitle={intl.formatMessage({ id: 'home', defaultMessage: 'Home' })}>
      {/* หัวเว็บ */}
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          LogicGate Web Learning Kit
        </Typography>
        <Typography variant="h6" color="text.secondary">
          ชุดเรียนรู้การทำงานของลอจิกเกต
        </Typography>
      </div>

      {/* 1 */}
      <details style={blockStyle} open>
        <summary style={summaryStyle}>
          1. ปัญหาที่ต้องการศึกษาและ/หรือวิจัย
        </summary>
        <Typography style={{ marginTop: 16 }}>
          เนื้อหาเรื่องลอจิกเกตในรายวิชาดิจิทัลเบื้องต้นเป็นเนื้อหาที่มีความซับซ้อน
          มีลักษณะเป็นนามธรรม และใช้สัญลักษณ์ทางตรรกะจำนวนมาก
          ส่งผลให้ผู้เรียนจำนวนมากไม่สามารถทำความเข้าใจเนื้อหาได้อย่างถูกต้อง
          ขาดสมาธิและความสนใจในการเรียนรู้
          รวมถึงไม่สามารถนำความรู้ไปประยุกต์ใช้ในการต่อวงจรลอจิกเกตได้
        </Typography>
      </details>

      {/* 2 */}
      <details style={blockStyle}>
        <summary style={summaryStyle}>
          2. หลักการเดิมหรือแนวทางเดิมที่ใช้ในการแก้ปัญหา
        </summary>
        <Typography style={{ marginTop: 16 }}>
          การจัดการเรียนการสอนในปัจจุบันส่วนใหญ่มุ่งเน้นการบรรยายเนื้อหา
          และการใช้แผนการสอนหรือใบงานเป็นหลัก
          ซึ่งยังขาดสื่อการเรียนรู้และกิจกรรมที่ช่วยส่งเสริมการคิดวิเคราะห์
          และไม่สามารถตอบสนองต่อความแตกต่างของผู้เรียนได้อย่างมีประสิทธิภาพ
        </Typography>
      </details>

      {/* 3 */}
      <details style={blockStyle}>
        <summary style={summaryStyle}>
          3. หลักการหรือแนวทางใหม่ที่ต้องการนำเสนอเพื่อแก้ปัญหา
        </summary>
        <Typography style={{ marginTop: 16 }}>
          โครงงานนี้เสนอการพัฒนาเว็บไซต์การเรียนรู้เรื่องลอจิกเกต
          ที่บูรณาการการเรียนรู้ภาคทฤษฎีควบคู่กับกิจกรรมภาคปฏิบัติ
          เพื่อช่วยให้ผู้เรียนสามารถเรียนรู้และทบทวนเนื้อหาได้ตามจังหวะของตนเอง
          ลดความซับซ้อนและความเป็นนามธรรมของเนื้อหา
          และส่งเสริมการเรียนรู้เชิงรุก
        </Typography>
      </details>

      {/* 4 */}
      <details style={blockStyle}>
        <summary style={summaryStyle}>
          4. ประโยชน์ที่คาดว่าจะได้รับ
        </summary>
        <ul style={{ marginTop: 16, paddingLeft: 20 }}>
          <li>ผู้เรียนเข้าใจหลักการทำงานของลอจิกเกตได้ชัดเจนยิ่งขึ้น</li>
          <li>ผู้เรียนสามารถเชื่อมโยงทฤษฎีกับการปฏิบัติจริงได้</li>
          <li>ผลสัมฤทธิ์ทางการเรียนของผู้เรียนสูงขึ้น</li>
          <li>ผู้เรียนสามารถเรียนรู้ได้ตามจังหวะและความแตกต่างของตนเอง</li>
        </ul>
      </details>
    </Page>
  )
}

export default HomePage