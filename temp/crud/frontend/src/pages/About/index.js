import React from 'react'
import { useIntl } from 'react-intl'
import Page from '../../containers/Page/Page'
import Scrollbar from '../../components/Scrollbar'

const teamMembers = [
  { name: 'นางสาวนิรภาดา ขัตติยะ', image: '/img/paeng.jpg' },
  { name: 'นางสาวรุสนีดา กูวิง', image: '/img/rus.jpeg' },
  { name: 'นายอิทธิกร ทองสิมา', image: '/img/ice.jpeg' },
  { name: 'นายปวริศวร์ วงศ์แสนสุข', image: '/img/ter.jpg' },
]

const About = () => {
  const intl = useIntl()

  return (
    <Page
      pageTitle={intl.formatMessage({ id: 'about', defaultMessage: 'About' })}
    >
      <Scrollbar>
        <div style={{ padding: 24 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: 24,
            }}
          >
            {teamMembers.map((member, index) => (
              <div
                key={index}
                style={{
                  textAlign: 'center',
                  border: '1px solid #ddd',
                  borderRadius: 8,
                  padding: 16,
                }}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  style={{
                    width: '100%',
                    borderRadius: 8,
                  }}
                />
                <h3 style={{ marginTop: 12 }}>{member.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </Scrollbar>
    </Page>
  )
}

export default About