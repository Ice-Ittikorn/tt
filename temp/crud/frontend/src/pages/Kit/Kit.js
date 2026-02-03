import React from 'react'
import { Typography } from '@mui/material'
import Page from '../../containers/Page/Page'
import { useIntl } from 'react-intl'


const HomePage = () => {
  const intl = useIntl()

  return (
    <Page pageTitle={intl.formatMessage({ id: 'kit', defaultMessage: 'Kit' })}>
      {/* หัวเว็บ */}
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          LogicGate Web Learning Kit
        </Typography>
        <Typography variant="h6" color="text.secondary">
          ชุดเรียนรู้การทำงานของลอจิกเกต
        </Typography>
      </div>

    </Page>
  )
}

export default HomePage